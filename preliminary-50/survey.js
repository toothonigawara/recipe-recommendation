(() => {
  "use strict";

  const STORAGE_KEY = "preliminary50SurveySession.v2";
  const STATE_SCHEMA_VERSION = 2;
  const RESPONSE_SCHEMA_VERSION = "preliminary-50-response-v2";
  const ACK_SOURCE = "preliminary-50-save-ack-v1";
  const REQUIRED_DISH_COUNT = 50;
  const LIKE = "like";
  const DISLIKE = "dislike";
  const config = window.PRELIMINARY_SURVEY_CONFIG || {};
  const catalog = Array.isArray(window.SWIPE_DISHES)
    ? window.SWIPE_DISHES
    : typeof SWIPE_DISHES !== "undefined"
      ? SWIPE_DISHES
      : [];
  const dishesById = new Map(catalog.map((dish) => [dish.id, dish]));

  const elements = {
    introScreen: document.querySelector("#introScreen"),
    swipeScreen: document.querySelector("#swipeScreen"),
    questionnaireScreen: document.querySelector("#questionnaireScreen"),
    completeScreen: document.querySelector("#completeScreen"),
    fatalScreen: document.querySelector("#fatalScreen"),
    fatalMessage: document.querySelector("#fatalMessage"),
    introForm: document.querySelector("#introForm"),
    introError: document.querySelector("#introError"),
    specificDishNotice: document.querySelector("#specificDishNotice"),
    participationControls: document.querySelector("#participationControls"),
    progressCount: document.querySelector("#progressCount"),
    progressBar: document.querySelector("#progressBar"),
    dishCard: document.querySelector("#dishCard"),
    dishImage: document.querySelector("#dishImage"),
    dishName: document.querySelector("#dishName"),
    dragAnswerNo: document.querySelector("#dragAnswerNo"),
    dragAnswerYes: document.querySelector("#dragAnswerYes"),
    dislikeButton: document.querySelector("#dislikeButton"),
    likeButton: document.querySelector("#likeButton"),
    questionnaireForm: document.querySelector("#questionnaireForm"),
    q1DecisionBasis: document.querySelector("#q1DecisionBasis"),
    comparisonList: document.querySelector("#comparisonList"),
    comparisonSkip: document.querySelector("#comparisonSkip"),
    q3DetailsWrap: document.querySelector("#q3DetailsWrap"),
    q3Details: document.querySelector("#q3Details"),
    q4AdditionalFeedback: document.querySelector("#q4AdditionalFeedback"),
    submissionStatus: document.querySelector("#submissionStatus"),
    submitButton: document.querySelector("#submitButton"),
    restartButtons: document.querySelectorAll(".restart-session-button"),
    submissionFrame: document.querySelector("#submissionFrame")
  };

  let state = null;
  let interactionLocked = false;
  let drag = null;
  let dragFrame = 0;

  function nowIso() {
    return new Date().toISOString();
  }

  function createSessionId() {
    const random = new Uint32Array(3);
    crypto.getRandomValues(random);
    return `pre50-${Date.now().toString(36)}-${[...random].map((value) => value.toString(36)).join("")}`;
  }

  function secureShuffle(values) {
    const shuffled = [...values];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const random = new Uint32Array(1);
      crypto.getRandomValues(random);
      const swapIndex = random[0] % (index + 1);
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
  }

  function hashString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededShuffle(values, seedText) {
    const shuffled = [...values];
    let seed = hashString(seedText) || 1;
    function random() {
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      return (seed >>> 0) / 4294967296;
    }
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
  }

  function resolveImagePath(dish) {
    if (/^(?:https?:|data:|\/)/.test(dish.image)) return dish.image;
    return `../${dish.image}`;
  }

  function validateCatalog() {
    if (catalog.length !== REQUIRED_DISH_COUNT) {
      return `確定版の料理データが${REQUIRED_DISH_COUNT}件ではありません（現在${catalog.length}件）。`;
    }
    const ids = catalog.map((dish) => dish.id);
    if (new Set(ids).size !== REQUIRED_DISH_COUNT) {
      return "料理IDに重複があります。";
    }
    const requiredFields = ["id", "dish_name", "image", "genre", "staple", "dish_type", "main_ingredient", "taste_level", "temperature"];
    const invalidDish = catalog.find((dish) => requiredFields.some((field) => !dish[field]));
    return invalidDish ? `${invalidDish.dish_name || invalidDish.id || "料理"}のデータに不足があります。` : "";
  }

  function persistState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      showFatal("回答をこの端末に保存できません。ブラウザのプライベートモードや保存設定を確認してください。");
      return false;
    }
  }

  function clearStoredStateOnLoad() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      // The survey can still start with in-memory state when storage is unavailable.
    }
  }

  function createState(initialState, demographics, hungerLevel) {
    return {
      schemaVersion: STATE_SCHEMA_VERSION,
      sessionId: createSessionId(),
      dataVersion: config.dataVersion,
      phase: "swipe",
      startedAt: nowIso(),
      swipeCompletedAt: null,
      initialState,
      demographics,
      hungerLevel,
      deckOrder: secureShuffle(catalog.map((dish) => dish.id)),
      answers: [],
      thirdLikePosition: null,
      comparisonPairs: null,
      questionnaire: {
        q1DecisionBasis: "",
        q2Reasons: {},
        q3Change: "",
        q3Details: "",
        q4AdditionalFeedback: ""
      },
      submission: {
        status: "not_submitted",
        lastAttemptAt: null,
        confirmedAt: null,
        error: ""
      }
    };
  }

  function showScreen(screenName) {
    const screenMap = {
      intro: elements.introScreen,
      swipe: elements.swipeScreen,
      questionnaire: elements.questionnaireScreen,
      complete: elements.completeScreen,
      fatal: elements.fatalScreen
    };
    Object.entries(screenMap).forEach(([name, screen]) => {
      if (screen) screen.hidden = name !== screenName;
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function showFatal(message) {
    if (elements.fatalMessage) elements.fatalMessage.textContent = message;
    showScreen("fatal");
  }

  function setAnswerButtonsDisabled(disabled) {
    elements.dislikeButton.disabled = disabled;
    elements.likeButton.disabled = disabled;
  }

  function resetCardTransform() {
    cancelAnimationFrame(dragFrame);
    elements.dishCard.classList.remove("is-dragging", "is-settling");
    elements.dishCard.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
    elements.dishCard.style.opacity = "1";
    elements.dragAnswerNo.style.opacity = "0";
    elements.dragAnswerYes.style.opacity = "0";
    elements.dragAnswerNo.style.transform = "rotate(0deg)";
    elements.dragAnswerYes.style.transform = "rotate(0deg)";
  }

  function renderSwipeCard() {
    const index = state.answers.length;
    const dishId = state.deckOrder[index];
    const dish = dishesById.get(dishId);
    if (!dish) {
      showFatal("表示する料理データを読み込めませんでした。");
      return;
    }
    resetCardTransform();
    interactionLocked = false;
    setAnswerButtonsDisabled(false);
    elements.progressCount.textContent = `${index + 1} / ${REQUIRED_DISH_COUNT}`;
    elements.progressBar.style.width = `${((index + 1) / REQUIRED_DISH_COUNT) * 100}%`;
    elements.dishImage.src = resolveImagePath(dish);
    elements.dishImage.alt = dish.dish_name;
    elements.dishName.textContent = dish.dish_name;

    const nextDish = dishesById.get(state.deckOrder[index + 1]);
    if (nextDish) {
      const preload = new Image();
      preload.src = resolveImagePath(nextDish);
    }
  }

  function buildComparisonPairs() {
    const liked = state.answers.filter((answer) => answer.action === LIKE);
    const disliked = state.answers.filter((answer) => answer.action === DISLIKE);
    if (liked.length === 0 || disliked.length === 0) return [];

    const candidates = [];
    liked.forEach((likedAnswer) => {
      disliked.forEach((dislikedAnswer) => {
        const likedDish = dishesById.get(likedAnswer.dishId);
        const dislikedDish = dishesById.get(dislikedAnswer.dishId);
        candidates.push({
          likedAnswer,
          dislikedAnswer,
          sameGenre: likedDish?.genre === dislikedDish?.genre,
          sameTasteLevel: likedDish?.taste_level === dislikedDish?.taste_level
        });
      });
    });

    const selected = [];
    const usedDishIds = new Set();

    function selectPair(axis, matchingCandidates) {
      const available = matchingCandidates.find((candidate) => {
        const likedId = candidate.likedAnswer.dishId;
        const dislikedId = candidate.dislikedAnswer.dishId;
        return !usedDishIds.has(likedId) && !usedDishIds.has(dislikedId);
      });
      if (!available) return;

      const candidate = available;
      const likedId = candidate.likedAnswer.dishId;
      const dislikedId = candidate.dislikedAnswer.dishId;
      selected.push({
        pairId: `pair-${axis}`,
        comparisonAxis: axis,
        sameGenre: candidate.sameGenre,
        sameTasteLevel: candidate.sameTasteLevel,
        dishes: [
          {
            dishId: likedId,
            action: LIKE,
            position: candidate.likedAnswer.position
          },
          {
            dishId: dislikedId,
            action: DISLIKE,
            position: candidate.dislikedAnswer.position
          }
        ]
      });
      usedDishIds.add(likedId);
      usedDishIds.add(dislikedId);
    }

    const genreCandidates = [
      ...seededShuffle(
        candidates.filter((candidate) => candidate.sameGenre && !candidate.sameTasteLevel),
        `${state.sessionId}:same-genre-different-taste`
      ),
      ...seededShuffle(
        candidates.filter((candidate) => candidate.sameGenre && candidate.sameTasteLevel),
        `${state.sessionId}:same-genre-fallback`
      )
    ];
    selectPair("genre", genreCandidates);

    const tasteCandidates = [
      ...seededShuffle(
        candidates.filter((candidate) => candidate.sameTasteLevel && !candidate.sameGenre),
        `${state.sessionId}:same-taste-different-genre`
      ),
      ...seededShuffle(
        candidates.filter((candidate) => candidate.sameTasteLevel && candidate.sameGenre),
        `${state.sessionId}:same-taste-fallback`
      )
    ];
    selectPair("taste_level", tasteCandidates);

    return selected;
  }

  function completeSwipePhase() {
    state.phase = "questionnaire";
    state.swipeCompletedAt = state.swipeCompletedAt || nowIso();
    state.comparisonPairs = state.comparisonPairs || buildComparisonPairs();
    persistState();
  }

  function commitAnswer(action, direction) {
    if (interactionLocked || state.phase !== "swipe") return;
    const index = state.answers.length;
    const dishId = state.deckOrder[index];
    if (!dishId) return;

    interactionLocked = true;
    setAnswerButtonsDisabled(true);
    const position = index + 1;
    state.answers.push({ position, dishId, action });

    if (action === LIKE && state.thirdLikePosition === null) {
      const likeCount = state.answers.filter((answer) => answer.action === LIKE).length;
      if (likeCount === 3) state.thirdLikePosition = position;
    }

    if (state.answers.length === REQUIRED_DISH_COUNT) completeSwipePhase();
    persistState();

    elements.dishCard.classList.remove("is-dragging");
    elements.dishCard.classList.add("is-settling");
    elements.dishCard.style.transform = `translate3d(${direction * Math.max(window.innerWidth, 520)}px, 0, 0) rotate(${direction * 14}deg)`;
    elements.dishCard.style.opacity = "0";

    window.setTimeout(() => {
      if (state.phase === "questionnaire") {
        renderQuestionnaire();
        showScreen("questionnaire");
      } else {
        renderSwipeCard();
      }
    }, 190);
  }

  function renderDragPosition(deltaX) {
    const bounded = Math.max(-220, Math.min(220, deltaX));
    const strength = Math.min(1, Math.abs(bounded) / 100);
    const labelOpacity = Math.min(1, strength * 1.6);
    const rotation = bounded / 24;
    elements.dishCard.style.transform = `translate3d(${bounded}px, 0, 0) rotate(${rotation}deg)`;
    elements.dragAnswerNo.style.opacity = bounded < 0 ? String(labelOpacity) : "0";
    elements.dragAnswerYes.style.opacity = bounded > 0 ? String(labelOpacity) : "0";
    elements.dragAnswerNo.style.transform = `rotate(${rotation}deg)`;
    elements.dragAnswerYes.style.transform = `rotate(${rotation}deg)`;
  }

  function handlePointerDown(event) {
    if (interactionLocked || state?.phase !== "swipe") return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      deltaX: 0
    };
    elements.dishCard.classList.remove("is-settling");
    elements.dishCard.classList.add("is-dragging");
    elements.dishCard.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    drag.deltaX = event.clientX - drag.startX;
    cancelAnimationFrame(dragFrame);
    dragFrame = requestAnimationFrame(() => renderDragPosition(drag.deltaX));
  }

  function finishPointerDrag(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const deltaX = drag.deltaX;
    drag = null;
    if (elements.dishCard.hasPointerCapture(event.pointerId)) {
      elements.dishCard.releasePointerCapture(event.pointerId);
    }
    const threshold = Math.min(100, elements.dishCard.clientWidth * 0.22);
    if (Math.abs(deltaX) >= threshold) {
      commitAnswer(deltaX > 0 ? LIKE : DISLIKE, deltaX > 0 ? 1 : -1);
      return;
    }
    elements.dishCard.classList.remove("is-dragging");
    elements.dishCard.classList.add("is-settling");
    elements.dishCard.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
    elements.dragAnswerNo.style.opacity = "0";
    elements.dragAnswerYes.style.opacity = "0";
    elements.dragAnswerNo.style.transform = "rotate(0deg)";
    elements.dragAnswerYes.style.transform = "rotate(0deg)";
    window.setTimeout(() => elements.dishCard.classList.remove("is-settling"), 190);
  }

  function createComparisonDish(answer) {
    const dish = dishesById.get(answer.dishId);
    const article = document.createElement("article");
    article.className = `comparison-dish ${answer.action === LIKE ? "is-like" : "is-dislike"}`;

    const image = document.createElement("img");
    image.src = resolveImagePath(dish);
    image.alt = dish.dish_name;

    const body = document.createElement("div");
    body.className = "comparison-dish-body";
    const name = document.createElement("strong");
    name.textContent = dish.dish_name;
    const response = document.createElement("span");
    response.textContent = answer.action === LIKE ? "今食べたい" : "今は食べたいと思わない";
    body.append(name, response);
    article.append(image, body);
    return article;
  }

  function renderComparisonPairs() {
    elements.comparisonList.replaceChildren();
    const pairs = state.comparisonPairs || [];
    elements.comparisonSkip.hidden = pairs.length > 0;
    elements.comparisonList.hidden = pairs.length === 0;

    pairs.forEach((pair, index) => {
      const pairSection = document.createElement("section");
      pairSection.className = "comparison-pair";
      const heading = document.createElement("h3");
      const comparisonNumber = pair.comparisonAxis === "taste_level" ? 2 : 1;
      heading.textContent = `比較 ${comparisonNumber}`;
      const dishes = document.createElement("div");
      dishes.className = "comparison-dishes";
      pair.dishes.forEach((answer) => dishes.appendChild(createComparisonDish(answer)));

      const label = document.createElement("label");
      label.htmlFor = `pairReason${index}`;
      label.className = "q3-details";
      const prompt = document.createElement("span");
      prompt.textContent = "判断が分かれた理由を教えてください。";
      const textarea = document.createElement("textarea");
      textarea.id = `pairReason${index}`;
      textarea.required = true;
      textarea.dataset.pairId = pair.pairId;
      textarea.placeholder = "自由に入力してください（「分からない」「特になし」でも構いません）";
      textarea.value = state.questionnaire.q2Reasons[pair.pairId] || "";
      label.append(prompt, textarea);
      pairSection.append(heading, dishes, label);
      elements.comparisonList.appendChild(pairSection);
    });
  }

  function renderQuestionnaire() {
    if (!state.comparisonPairs) {
      state.comparisonPairs = buildComparisonPairs();
      persistState();
    }
    elements.q1DecisionBasis.value = state.questionnaire.q1DecisionBasis || "";
    const q3Choice = elements.questionnaireForm.querySelector(
      `input[name="q3Change"][value="${state.questionnaire.q3Change}"]`
    );
    if (q3Choice) q3Choice.checked = true;
    elements.q3Details.value = state.questionnaire.q3Details || "";
    elements.q3DetailsWrap.hidden = state.questionnaire.q3Change !== "changed";
    elements.q4AdditionalFeedback.value = state.questionnaire.q4AdditionalFeedback || "";
    renderComparisonPairs();

    if (state.submission?.status === "failed") {
      showSubmissionStatus(state.submission.error || "送信できませんでした。もう一度お試しください。", "error");
    } else {
      elements.submissionStatus.hidden = true;
    }
  }

  function saveQuestionnaireDraft() {
    state.questionnaire.q1DecisionBasis = elements.q1DecisionBasis.value;
    elements.comparisonList.querySelectorAll("textarea[data-pair-id]").forEach((textarea) => {
      state.questionnaire.q2Reasons[textarea.dataset.pairId] = textarea.value;
    });
    const q3Choice = elements.questionnaireForm.querySelector('input[name="q3Change"]:checked');
    state.questionnaire.q3Change = q3Choice?.value || "";
    state.questionnaire.q3Details = elements.q3Details.value;
    state.questionnaire.q4AdditionalFeedback = elements.q4AdditionalFeedback.value;
    persistState();
  }

  function buildResponsePayload() {
    const pairs = (state.comparisonPairs || []).map((pair) => ({
      pairId: pair.pairId,
      comparisonAxis: pair.comparisonAxis,
      sameGenre: pair.sameGenre,
      sameTasteLevel: pair.sameTasteLevel,
      dishes: pair.dishes.map((answer) => ({
        dishId: answer.dishId,
        action: answer.action,
        position: answer.position
      })),
      reason: (state.questionnaire.q2Reasons[pair.pairId] || "").trim()
    }));

    return {
      schemaVersion: RESPONSE_SCHEMA_VERSION,
      submissionId: state.sessionId,
      session: {
        sessionId: state.sessionId,
        startedAt: state.startedAt,
        swipeCompletedAt: state.swipeCompletedAt,
        submittedAt: nowIso(),
        initialState: state.initialState,
        age: state.demographics.age,
        gender: state.demographics.gender,
        hungerLevel: state.hungerLevel,
        dataVersion: state.dataVersion
      },
      cards: state.answers.map((answer) => ({ ...answer })),
      reference: {
        thirdLikePosition: state.thirdLikePosition
      },
      questionnaire: {
        q1DecisionBasis: state.questionnaire.q1DecisionBasis.trim(),
        q2Comparisons: pairs,
        q3DirectionChange: {
          answer: state.questionnaire.q3Change,
          details: state.questionnaire.q3Details.trim()
        },
        q4AdditionalFeedback: state.questionnaire.q4AdditionalFeedback.trim()
      }
    };
  }

  function showSubmissionStatus(message, type) {
    elements.submissionStatus.hidden = false;
    elements.submissionStatus.className = `submission-status is-${type}`;
    elements.submissionStatus.textContent = message;
  }

  function submitPayload(payload) {
    const endpoint = String(config.responseEndpoint || "").trim();
    if (!endpoint) {
      return Promise.reject(new Error("回答の保存先がまだ設定されていません。調査担当者にお知らせください。"));
    }

    return new Promise((resolve, reject) => {
      const submissionForm = document.createElement("form");
      submissionForm.method = "post";
      submissionForm.action = endpoint;
      submissionForm.target = elements.submissionFrame.name;
      submissionForm.hidden = true;

      const fields = {
        payload: JSON.stringify(payload),
        returnOrigin: window.location.origin === "null" ? "*" : window.location.origin,
        ackSource: ACK_SOURCE
      };
      Object.entries(fields).forEach(([name, value]) => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        input.value = value;
        submissionForm.appendChild(input);
      });

      let settled = false;
      const cleanup = () => {
        window.removeEventListener("message", handleMessage);
        submissionForm.remove();
      };
      const timeout = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error("保存完了を確認できませんでした。通信状態を確認して、もう一度送信してください。"));
      }, Number(config.submissionTimeoutMs) || 20000);

      function handleMessage(event) {
        const isGoogleResponse = event.origin === "https://script.google.com"
          || /^https:\/\/[a-z0-9-]+-script\.googleusercontent\.com$/.test(event.origin);
        if (settled || !isGoogleResponse) return;
        const message = typeof event.data === "string" ? parseMessage(event.data) : event.data;
        if (!message || message.source !== ACK_SOURCE || message.sessionId !== state.sessionId) return;
        settled = true;
        window.clearTimeout(timeout);
        cleanup();
        if (message.ok) {
          resolve(message);
        } else {
          reject(new Error(message.error || "回答を保存できませんでした。"));
        }
      }

      window.addEventListener("message", handleMessage);
      document.body.appendChild(submissionForm);
      submissionForm.submit();
    });
  }

  function parseMessage(value) {
    try {
      return JSON.parse(value);
    } catch (error) {
      return null;
    }
  }

  async function handleQuestionnaireSubmit(event) {
    event.preventDefault();
    saveQuestionnaireDraft();
    if (!elements.questionnaireForm.reportValidity()) return;

    const payload = buildResponsePayload();
    state.submission = {
      status: "pending",
      lastAttemptAt: nowIso(),
      confirmedAt: null,
      error: ""
    };
    persistState();
    elements.submitButton.disabled = true;
    elements.submitButton.textContent = "送信しています...";
    showSubmissionStatus("回答を保存しています。このままお待ちください。", "pending");

    try {
      const confirmation = await submitPayload(payload);
      state.phase = "complete";
      state.submission = {
        status: "confirmed",
        lastAttemptAt: state.submission.lastAttemptAt,
        confirmedAt: nowIso(),
        serverStatus: confirmation.status || "saved",
        error: ""
      };
      persistState();
      showScreen("complete");
    } catch (error) {
      state.phase = "questionnaire";
      state.submission = {
        status: "failed",
        lastAttemptAt: state.submission.lastAttemptAt,
        confirmedAt: null,
        error: error.message
      };
      persistState();
      elements.submitButton.disabled = false;
      elements.submitButton.textContent = "もう一度送信する";
      showSubmissionStatus(error.message, "error");
    }
  }

  function renderFromState() {
    if (!state) {
      showScreen("intro");
      return;
    }
    if (state.phase === "complete" && state.submission?.status === "confirmed") {
      showScreen("complete");
      return;
    }
    if (state.answers.length >= REQUIRED_DISH_COUNT || state.phase === "questionnaire") {
      state.phase = "questionnaire";
      renderQuestionnaire();
      showScreen("questionnaire");
      return;
    }
    state.phase = "swipe";
    renderSwipeCard();
    showScreen("swipe");
  }

  elements.introForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!elements.introForm.reportValidity()) {
      elements.introError.hidden = false;
      elements.introError.textContent = "年齢・性別・空腹度・回答区分・同意欄を確認してください。";
      return;
    }
    const formData = new FormData(elements.introForm);
    const initialState = formData.get("initialState");
    if (initialState === "specific_dish") {
      elements.specificDishNotice.hidden = false;
      elements.participationControls.hidden = true;
      return;
    }
    const demographics = {
      age: Number(formData.get("age")),
      gender: formData.get("gender")
    };
    const hungerLevel = Number(formData.get("hungerLevel"));
    state = createState(initialState, demographics, hungerLevel);
    if (!persistState()) return;
    elements.introError.hidden = true;
    renderSwipeCard();
    showScreen("swipe");
  });

  elements.introForm.addEventListener("change", (event) => {
    if (event.target.name !== "initialState") return;
    const isSpecificDish = event.target.value === "specific_dish";
    elements.specificDishNotice.hidden = !isSpecificDish;
    elements.participationControls.hidden = isSpecificDish;
    elements.introError.hidden = true;
  });

  elements.dislikeButton.addEventListener("click", () => commitAnswer(DISLIKE, -1));
  elements.likeButton.addEventListener("click", () => commitAnswer(LIKE, 1));
  elements.dishCard.addEventListener("pointerdown", handlePointerDown);
  elements.dishCard.addEventListener("pointermove", handlePointerMove);
  elements.dishCard.addEventListener("pointerup", finishPointerDrag);
  elements.dishCard.addEventListener("pointercancel", finishPointerDrag);

  elements.questionnaireForm.addEventListener("input", (event) => {
    if (event.target.matches("textarea")) saveQuestionnaireDraft();
  });
  elements.questionnaireForm.addEventListener("change", (event) => {
    if (event.target.name === "q3Change") {
      elements.q3DetailsWrap.hidden = event.target.value !== "changed";
    }
    saveQuestionnaireDraft();
  });
  elements.questionnaireForm.addEventListener("submit", handleQuestionnaireSubmit);

  elements.restartButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const confirmed = window.confirm("現在の回答を消して、最初からやり直しますか？");
      if (!confirmed) return;
      try {
        localStorage.removeItem(STORAGE_KEY);
        window.location.reload();
      } catch (error) {
        showFatal("新しい回答を開始できませんでした。ブラウザの保存設定を確認してください。");
      }
    });
  });

  elements.dishImage.addEventListener("error", () => {
    showFatal("料理画像を読み込めませんでした。通信状態を確認してページを再読み込みしてください。");
  });

  const catalogError = validateCatalog();
  if (catalogError) {
    showFatal(catalogError);
    return;
  }
  if (!config.dataVersion) {
    showFatal("料理データのバージョンが設定されていません。");
    return;
  }

  clearStoredStateOnLoad();
  state = null;
  renderFromState();
})();
