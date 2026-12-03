const ACK_SOURCE = "preliminary-50-save-ack-v1";
const DEFAULT_SHEET_NAME = "responses";
const HEADERS = [
  "session_id",
  "received_at",
  "age",
  "gender",
  "hunger_level",
  "initial_state",
  "data_version",
  "third_like_position",
  "like_count",
  "cards_json",
  "q1_decision_basis",
  "q2_comparisons_json",
  "q3_change",
  "q3_details",
  "q4_additional_feedback",
  "payload_json"
];

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: "preliminary-50-collector" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(event) {
  const returnOrigin = normalizeReturnOrigin_(event && event.parameter && event.parameter.returnOrigin);
  let response;

  try {
    const rawPayload = event && event.parameter && event.parameter.payload;
    if (!rawPayload) throw new Error("payload is required");
    const payload = JSON.parse(rawPayload);
    validatePayload_(payload);
    const status = upsertResponse_(payload);
    response = {
      source: ACK_SOURCE,
      ok: true,
      sessionId: payload.session.sessionId,
      status: status
    };
  } catch (error) {
    response = {
      source: ACK_SOURCE,
      ok: false,
      sessionId: readSessionId_(event),
      error: String(error && error.message ? error.message : error)
    };
  }

  return acknowledgementPage_(response, returnOrigin);
}

function validatePayload_(payload) {
  if (!payload || payload.schemaVersion !== "preliminary-50-response-v2") {
    throw new Error("unsupported schema version");
  }
  if (!payload.session || !/^[A-Za-z0-9-]{12,160}$/.test(payload.session.sessionId || "")) {
    throw new Error("invalid session id");
  }
  if (payload.submissionId !== payload.session.sessionId) {
    throw new Error("submission id does not match session id");
  }
  if (!payload.session.initialState || !payload.session.dataVersion) {
    throw new Error("session metadata is incomplete");
  }
  if (["specific_dish", "direction_only", "undecided"].indexOf(payload.session.initialState) === -1) {
    throw new Error("invalid initial state");
  }
  if (!Number.isInteger(payload.session.age) || payload.session.age < 10 || payload.session.age > 100) {
    throw new Error("invalid age");
  }
  if (["male", "female", "other", "prefer_not_to_say"].indexOf(payload.session.gender) === -1) {
    throw new Error("invalid gender");
  }
  if (!Number.isInteger(payload.session.hungerLevel) || payload.session.hungerLevel < 1 || payload.session.hungerLevel > 5) {
    throw new Error("invalid hunger level");
  }
  if (!Array.isArray(payload.cards) || payload.cards.length !== 50) {
    throw new Error("exactly 50 card responses are required");
  }

  const dishIds = {};
  payload.cards.forEach(function (card, index) {
    if (card.position !== index + 1) throw new Error("card positions must be sequential");
    if (!card.dishId || dishIds[card.dishId]) throw new Error("dish ids must be unique");
    if (["like", "dislike"].indexOf(card.action) === -1) throw new Error("invalid card action");
    dishIds[card.dishId] = true;
  });

  const likePositions = payload.cards
    .filter(function (card) { return card.action === "like"; })
    .map(function (card) { return card.position; });
  const expectedThirdLikePosition = likePositions.length >= 3 ? likePositions[2] : null;
  const thirdLikePosition = payload.reference && payload.reference.thirdLikePosition;
  if (thirdLikePosition !== expectedThirdLikePosition) {
    throw new Error("third-like position does not match card responses");
  }
  if (!payload.questionnaire || !String(payload.questionnaire.q1DecisionBasis || "").trim()) {
    throw new Error("Q1 is required");
  }
  const comparisons = payload.questionnaire.q2Comparisons || [];
  if (!Array.isArray(comparisons) || comparisons.length > 2) {
    throw new Error("Q2 must contain at most two comparisons");
  }
  comparisons.forEach(function (comparison) {
    if (!Array.isArray(comparison.dishes) || comparison.dishes.length !== 2) {
      throw new Error("each Q2 comparison must contain two dishes");
    }
    const actions = comparison.dishes.map(function (dish) { return dish.action; }).sort().join(",");
    if (actions !== "dislike,like") throw new Error("Q2 must compare opposite responses");
    if (comparison.dishes.some(function (dish) { return !dishIds[dish.dishId]; })) {
      throw new Error("Q2 contains a dish that was not presented");
    }
    if (!String(comparison.reason || "").trim()) throw new Error("Q2 reason is required");
  });
  const q3Answer = payload.questionnaire.q3DirectionChange && payload.questionnaire.q3DirectionChange.answer;
  if (["changed", "unchanged", "unknown"].indexOf(q3Answer) === -1) {
    throw new Error("Q3 is required");
  }
}

function upsertResponse_(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const sheet = getResponseSheet_();
    const sessionId = payload.session.sessionId;
    const cards = payload.cards;
    const q2 = payload.questionnaire.q2Comparisons || [];
    const q3 = payload.questionnaire.q3DirectionChange || {};
    const valuesByHeader = {
      session_id: sessionId,
      received_at: new Date(),
      initial_state: payload.session.initialState,
      age: payload.session.age,
      gender: payload.session.gender,
      hunger_level: payload.session.hungerLevel,
      data_version: payload.session.dataVersion,
      third_like_position: payload.reference.thirdLikePosition === null ? "" : payload.reference.thirdLikePosition,
      like_count: cards.filter(function (card) { return card.action === "like"; }).length,
      cards_json: JSON.stringify(cards),
      q1_decision_basis: payload.questionnaire.q1DecisionBasis,
      q2_comparisons_json: JSON.stringify(q2),
      q3_change: q3.answer || "",
      q3_details: q3.details || "",
      q4_additional_feedback: payload.questionnaire.q4AdditionalFeedback || "",
      payload_json: JSON.stringify(payload)
    };
    const currentHeaders = getSheetHeaders_(sheet);
    const existingRow = findSessionRow_(sheet, sessionId, currentHeaders);
    if (existingRow) {
      HEADERS.forEach(function (header) {
        sheet.getRange(existingRow, currentHeaders.indexOf(header) + 1).setValue(valuesByHeader[header]);
      });
      return "updated";
    }
    const row = currentHeaders.map(function (header) {
      return Object.prototype.hasOwnProperty.call(valuesByHeader, header) ? valuesByHeader[header] : "";
    });
    sheet.appendRow(row);
    return "created";
  } finally {
    lock.releaseLock();
  }
}

function getResponseSheet_() {
  const properties = PropertiesService.getScriptProperties();
  const spreadsheetId = properties.getProperty("SPREADSHEET_ID");
  const sheetName = properties.getProperty("SHEET_NAME") || DEFAULT_SHEET_NAME;
  if (!spreadsheetId) throw new Error("SPREADSHEET_ID is not configured");

  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  let sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) sheet = spreadsheet.insertSheet(sheetName);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 1) {
    const headerWidth = Math.max(sheet.getLastColumn(), HEADERS.length);
    sheet.getRange(1, 1, 1, headerWidth).clearContent();
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  } else {
    const currentHeaders = getSheetHeaders_(sheet);
    if (currentHeaders.indexOf("session_id") === -1) {
      throw new Error("response sheet must contain a session_id column");
    }
    const missingHeaders = HEADERS.filter(function (header) {
      return currentHeaders.indexOf(header) === -1;
    });
    if (missingHeaders.length) {
      sheet
        .getRange(1, sheet.getLastColumn() + 1, 1, missingHeaders.length)
        .setValues([missingHeaders]);
    }
  }
  return sheet;
}

function getSheetHeaders_(sheet) {
  const seenHeaders = {};
  return sheet
    .getRange(1, 1, 1, sheet.getLastColumn())
    .getValues()[0]
    .map(function (header, index) {
      const normalized = String(header || "").trim() || "__blank_column_" + (index + 1);
      if (seenHeaders[normalized]) {
        return "__duplicate_column_" + (index + 1) + "_" + normalized;
      }
      seenHeaders[normalized] = true;
      return normalized;
    });
}

function findSessionRow_(sheet, sessionId, headers) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return null;
  const sessionColumn = headers.indexOf("session_id") + 1;
  const match = sheet
    .getRange(2, sessionColumn, lastRow - 1, 1)
    .createTextFinder(sessionId)
    .matchEntireCell(true)
    .findNext();
  return match ? match.getRow() : null;
}

function acknowledgementPage_(message, targetOrigin) {
  const safeMessage = safeJson_(message);
  const safeOrigin = safeJson_(targetOrigin);
  return HtmlService.createHtmlOutput(
    "<!doctype html><meta charset=\"utf-8\"><script>" +
    "window.top.postMessage(" + safeMessage + "," + safeOrigin + ");" +
    "</script>"
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function normalizeReturnOrigin_(value) {
  if (value === "*") return "*";
  const origin = String(value || "");
  return /^https?:\/\/[A-Za-z0-9._:-]+$/.test(origin) ? origin : "*";
}

function safeJson_(value) {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function readSessionId_(event) {
  try {
    const payload = JSON.parse(event.parameter.payload || "{}");
    return payload.session && payload.session.sessionId || "";
  } catch (error) {
    return "";
  }
}
