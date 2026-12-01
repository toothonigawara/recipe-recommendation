// Recipe data is loaded from recipes-data.js.

const labels = {
  taste: {
    rich: "ガッツリ",
    "semi-rich": "ややガッツリ",
    "semi-light": "ややあっさり",
    light: "あっさり"
  },
  time: {
    easy: "簡単 〜15分",
    normal: "普通 15〜30分",
    slow: "じっくり 30分〜"
  },
  temperature: {
    warm: "温かい",
    cold: "冷たい"
  },
  genre: {
    "和食": "和食",
    "洋食": "洋食",
    "中華": "中華",
    "韓国": "韓国",
    "その他": "その他"
  },
  dishType: {
    rice: "ご飯もの",
    noodle: "麺料理",
    bread: "パン料理",
    side: "おかず",
    soup: "汁物・鍋",
    coldDish: "サラダ・冷菜",
    other: "その他"
  },
  mainIngredient: {
    meat: "肉",
    fish: "魚",
    egg: "卵",
    soy: "豆腐・大豆",
    vegetable: "野菜中心",
    other: "その他"
  },
  ingredients: {
    leafyVegetable: "葉物野菜",
    vegetableAll: "野菜",
    mushroom: "きのこ",
    rootVegetable: "根菜",
    soy: "豆腐・大豆系",
    seafood: "魚介",
    egg: "卵",
    noodle: "麺",
    rice: "米",
    chicken: "鶏肉",
    meat: "肉類",
    richDairy: "チーズ・バター・マヨ系",
    beef: "牛肉",
    pork: "豚肉",
    chicken: "鶏肉",
    minced_meat: "挽肉",
    ham: "ハム",
    bacon: "ベーコン",
    aji: "アジ",
    squid: "いか",
    sardine: "イワシ",
    shrimp: "えび",
    shellfish: "貝",
    oyster: "かき",
    crab: "かに",
    salmon: "サケ",
    mackerel: "サバ",
    saury: "サンマ",
    shirasu: "しらす",
    whitefish: "白身魚",
    octopus: "たこ",
    yellowtail: "ブリ",
    scallop: "ほたて",
    tuna_sashimi: "マグロ",
    asparagus: "アスパラ",
    avocado: "アボカド",
    enoki: "えのき茸",
    turnip: "かぶ",
    pumpkin: "かぼちゃ",
    cabbage: "キャベツ",
    cucumber: "きゅうり",
    burdock: "ごぼう",
    komatsuna: "小松菜",
    sweet_potato: "さつま芋",
    taro: "里芋",
    green_bean: "さやいんげん",
    shishito: "ししとう",
    shimeji: "しめじ",
    potato: "じゃが芋",
    chrysanthemum: "春菊",
    celery: "セロリ",
    daikon: "大根",
    bamboo_shoot: "たけのこ",
    onion: "玉ねぎ",
    bok_choy: "チンゲン菜",
    winter_melon: "冬瓜",
    tomato: "トマト",
    nagaimo: "長芋・大和芋",
    eggplant: "なす",
    shiitake: "生しいたけ",
    nira: "にら",
    carrot: "にんじん",
    green_onion: "ネギ",
    napa_cabbage: "白菜",
    bell_pepper: "ピーマン",
    broccoli: "ブロッコリー",
    bitter_melon: "ゴーヤ",
    corn: "コーン缶",
    spinach: "ほうれん草",
    bean_sprouts: "もやし",
    lettuce: "レタス",
    lotus_root: "レンコン",
    egg: "卵",
    tofu: "豆腐",
    atsuage: "厚揚げ",
    aburaage: "油揚げ",
    soybean: "大豆",
    natto: "納豆",
    okara: "おから",
    wakame: "わかめ",
    kiriboshi_daikon: "切り干し大根",
    kombu: "昆布",
    dried_shiitake: "干しいたけ",
    hijiki: "ひじき",
    fried_fishcake: "さつまあげ",
    seaweed_salad: "海藻サラダ",
    chikuwa: "ちくわ",
    mozuku: "もずく",
    canned_tuna: "ツナ",
    jellyfish: "きくらげ",
    mentaiko: "明太子",
    harusame: "春雨",
    ginger: "ショウガ",
    garlic: "にんにく",
    konnyaku: "こんにゃく",
    rice: "ご飯・米",
    udon: "うどん",
    soba: "そば",
    noodles: "中華麺",
    somen: "そうめん",
    ramen: "ラーメン",
    yakisoba_noodles: "焼きそば麺",
    rice_noodles: "ビーフン・フォー",
    pasta: "パスタ",
    cheese: "チーズ",
    butter: "バター",
    mayonnaise: "マヨネーズ",
    milk: "牛乳",
    flour: "小麦粉",
    bread: "パン",
    richDairy: "チーズ・バター・マヨ系",
    curry_roux: "カレールゥ"
  }
};

const ingredientTasteCategories = [
  {
    id: "leafyVegetable",
    label: "葉物野菜",
    score: 1,
    tags: ["cabbage", "asparagus", "cucumber", "bitter_melon", "green_bean", "shishito", "komatsuna", "chrysanthemum", "celery", "bamboo_shoot", "bok_choy", "winter_melon", "tomato", "eggplant", "napa_cabbage", "nira", "green_onion", "bell_pepper", "broccoli", "spinach", "bean_sprouts", "lettuce"]
  },
  {
    id: "mushroom",
    label: "きのこ",
    score: 2,
    tags: ["enoki", "shimeji", "shiitake", "dried_shiitake", "jellyfish"]
  },
  {
    id: "rootVegetable",
    label: "根菜",
    score: 3,
    tags: ["turnip", "pumpkin", "burdock", "sweet_potato", "taro", "potato", "daikon", "onion", "nagaimo", "carrot", "corn", "lotus_root"]
  },
  {
    id: "soy",
    label: "豆腐・大豆系",
    score: 3,
    tags: ["tofu", "atsuage", "aburaage", "soybean", "natto", "okara"]
  },
  {
    id: "seafood",
    label: "魚介",
    score: 4,
    tags: ["aji", "squid", "sardine", "shrimp", "shellfish", "oyster", "crab", "salmon", "mackerel", "saury", "shirasu", "whitefish", "octopus", "yellowtail", "scallop", "tuna_sashimi", "canned_tuna", "mentaiko", "fried_fishcake", "chikuwa"]
  },
  {
    id: "egg",
    label: "卵",
    score: 5,
    tags: ["egg"]
  },
  {
    id: "noodle",
    label: "麺",
    score: 6,
    tags: ["udon", "soba", "noodles", "somen", "ramen", "yakisoba_noodles", "rice_noodles", "pasta", "harusame"]
  },
  {
    id: "rice",
    label: "米",
    score: 6,
    tags: ["rice", "bread", "flour"]
  },
  {
    id: "chicken",
    label: "鶏肉",
    score: 6,
    tags: ["chicken"]
  },
  {
    id: "meat",
    label: "肉類",
    score: 8,
    tags: ["beef", "pork", "minced_meat", "ham", "bacon"]
  },
  {
    id: "richDairy",
    label: "チーズ・バター・マヨ系",
    score: 10,
    tags: ["cheese", "butter", "mayonnaise", "milk"]
  }
];

const ingredientTasteCategoryById = ingredientTasteCategories.reduce((map, category) => {
  map[category.id] = category;
  return map;
}, {});

const ingredientTasteCategoryByTag = ingredientTasteCategories.reduce((map, category) => {
  category.tags.forEach((tag) => {
    map[tag] = category;
  });
  return map;
}, {});

const ingredientTasteCategoryIds = new Set(ingredientTasteCategories.map((category) => category.id));

const uncategorizedLightVegetableTags = [
  "asparagus",
  "green_bean",
  "shishito",
  "celery",
  "bamboo_shoot",
  "winter_melon",
  "tomato",
  "eggplant",
  "bell_pepper",
  "broccoli",
  "garlic",
  "ginger",
  "kiriboshi_daikon",
  "konnyaku",
  "wakame",
  "kombu",
  "hijiki",
  "seaweed_salad",
  "mozuku",
  "jellyfish",
  "curry_roux"
];

const fallbackMaterialScoreByTag = uncategorizedLightVegetableTags.reduce((map, tag) => {
  map[tag] = 3;
  return map;
}, {});

const preferredIngredientTasteScore = {
  light: 2,
  "semi-light": 4,
  "semi-rich": 6.5,
  rich: 8.5
};

const tasteDistance = {
  rich: { rich: 0, "semi-rich": 1, "semi-light": 2, light: 3 },
  "semi-rich": { rich: 1, "semi-rich": 0, "semi-light": 1, light: 2 },
  "semi-light": { rich: 2, "semi-rich": 1, "semi-light": 0, light: 1 },
  light: { rich: 3, "semi-rich": 2, "semi-light": 1, light: 0 }
};

const timeDistance = {
  easy: { easy: 0, normal: 1, slow: 2 },
  normal: { easy: 1, normal: 0, slow: 1 },
  slow: { easy: 2, normal: 1, slow: 0 }
};

const form = document.querySelector("#recommendForm");
const recommendations = document.querySelector("#recommendations");
const summaryStrip = document.querySelector("#summaryStrip");
const resultJumpNav = document.querySelector("#resultJumpNav");
const swipeInsightPanel = document.querySelector("#swipeInsightPanel");
const swipeLikedDishes = document.querySelector("#swipeLikedDishes");
const recommendationRefresh = document.querySelector("#recommendationRefresh");
const retryRecommendationsButton = document.querySelector("#retryRecommendationsButton");
const recommendationRetryStatus = document.querySelector("#recommendationRetryStatus");
const researchFeedbackPanel = document.querySelector("#researchFeedbackPanel");
const researchFeedbackForm = document.querySelector("#researchFeedbackForm");
const researchFeedbackLead = document.querySelector("#researchFeedbackLead");
const researchStartingStateText = document.querySelector("#researchStartingStateText");
const researchStartingDirections = document.querySelector("#researchStartingDirections");
const researchDishOptions = document.querySelector("#researchDishOptions");
const swipeDecisionFactorsError = document.querySelector("#swipeDecisionFactorsError");
const researchSaveNote = document.querySelector("#researchSaveNote");
const researchSubmitButton = document.querySelector("#researchSubmitButton");
const researchSubmitFrame = document.querySelector("#researchSubmitFrame");
const template = document.querySelector("#recipeCardTemplate");
const ingredientDialog = document.querySelector("#ingredientDialog");
const openIngredientSelector = document.querySelector("#openIngredientSelector");
const closeIngredientSelector = document.querySelector("#closeIngredientSelector");
const backIngredientSelector = document.querySelector("#backIngredientSelector");
const confirmIngredientSelector = document.querySelector("#confirmIngredientSelector");
const clearIngredientSelector = document.querySelector("#clearIngredientSelector");
const ingredientCount = document.querySelector("#ingredientCount");
const selectedIngredients = document.querySelector("#selectedIngredients");
const videoDialog = document.querySelector("#videoDialog");
const closeVideoDialog = document.querySelector("#closeVideoDialog");
const videoDialogTitle = document.querySelector("#videoDialogTitle");
const videoFrameWrap = document.querySelector("#videoFrameWrap");
const searchButton = document.querySelector("#searchButton");
const brandHomeLink = document.querySelector("#brandHomeLink");
const floatingBackButton = document.querySelector("#floatingBackButton");
let activeSwipeDishId = "";
let lastDisplayedRecipes = [];
let displayedRecipeIds = new Set();
let recommendationContextKey = "";
let recommendationHistory = [];
let researchSubmissionPending = false;

const defaultConditions = {
  taste: "",
  time: "",
  temperature: "",
  dishType: "",
  mainIngredient: "",
  noKnife: false,
  noHeat: false
};

const ingredientChoiceIdsByGroup = {
  meat: ["beef", "pork", "minced_meat", "ham", "bacon"],
  seafood: ["aji", "squid", "sardine", "shrimp", "shellfish", "oyster", "crab", "salmon", "mackerel", "saury", "shirasu", "whitefish", "octopus", "yellowtail", "scallop", "tuna_sashimi", "canned_tuna", "mentaiko"],
  vegetableAll: ["leafyVegetable", "rootVegetable", "cabbage", "cucumber", "komatsuna", "bok_choy", "napa_cabbage", "nira", "green_onion", "spinach", "bean_sprouts", "lettuce", "turnip", "pumpkin", "burdock", "sweet_potato", "taro", "potato", "daikon", "onion", "nagaimo", "carrot", "lotus_root", "tomato", "eggplant", "bell_pepper", "broccoli"],
  leafyVegetable: ["cabbage", "cucumber", "komatsuna", "bok_choy", "napa_cabbage", "nira", "green_onion", "spinach", "bean_sprouts", "lettuce"],
  rootVegetable: ["turnip", "pumpkin", "burdock", "sweet_potato", "taro", "potato", "daikon", "onion", "nagaimo", "carrot", "lotus_root"],
  mushroom: ["enoki", "shimeji", "shiitake", "dried_shiitake", "jellyfish"],
  soy: ["tofu", "atsuage", "aburaage", "soybean", "natto", "okara"],
  noodle: ["pasta", "udon", "soba", "noodles", "somen", "ramen", "yakisoba_noodles", "rice_noodles", "harusame"],
  richDairy: ["cheese", "butter"]
};

const dishTypeTagGroups = {
  rice: ["rice"],
  bread: ["bread"],
  noodle: ["udon", "soba", "noodles", "somen", "ramen", "yakisoba_noodles", "rice_noodles", "pasta", "harusame"]
};

const mainIngredientTagGroups = {
  meat: ["beef", "pork", "chicken", "minced_meat", "ham", "bacon"],
  fish: ["aji", "squid", "sardine", "shrimp", "shellfish", "oyster", "crab", "salmon", "mackerel", "saury", "shirasu", "whitefish", "octopus", "yellowtail", "scallop", "tuna_sashimi", "canned_tuna", "mentaiko", "fried_fishcake", "chikuwa"],
  egg: ["egg"],
  soy: ["tofu", "atsuage", "aburaage", "soybean", "natto", "okara"],
  vegetable: ["cabbage", "asparagus", "cucumber", "bitter_melon", "green_bean", "shishito", "komatsuna", "chrysanthemum", "celery", "bamboo_shoot", "bok_choy", "winter_melon", "tomato", "eggplant", "napa_cabbage", "nira", "green_onion", "bell_pepper", "broccoli", "spinach", "bean_sprouts", "lettuce", "turnip", "pumpkin", "burdock", "sweet_potato", "taro", "potato", "daikon", "onion", "nagaimo", "carrot", "corn", "lotus_root", "enoki", "shimeji", "shiitake", "dried_shiitake", "wakame", "kiriboshi_daikon", "kombu", "hijiki", "seaweed_salad", "mozuku", "jellyfish"]
};

const excludedRecipeIds = new Set([
  "h_IcKPmseHs"
]);

const requiredConditionGroups = ["taste", "time", "temperature", "dishType", "mainIngredient"];

function readConditions() {
  if (!form) return readConditionsFromUrl();

  const formData = new FormData(form);
  return {
    taste: formData.get("taste") || "",
    time: formData.get("time") || "",
    temperature: formData.get("temperature") || "",
    dishType: normalizeOptionalChoice(formData.get("dishType")),
    mainIngredient: normalizeOptionalChoice(formData.get("mainIngredient")),
    noKnife: formData.has("noKnife"),
    noHeat: formData.has("noHeat")
  };
}

function readConditionsFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return {
    taste: params.get("taste") || "",
    time: params.get("time") || "",
    temperature: params.get("temperature") || "",
    dishType: normalizeOptionalChoice(params.get("dishType")),
    mainIngredient: normalizeOptionalChoice(params.get("mainIngredient")),
    noKnife: params.get("noKnife") === "1",
    noHeat: params.get("noHeat") === "1"
  };
}

function normalizeOptionalChoice(value) {
  return value && value !== "any" ? value : "";
}

function isReloadNavigation() {
  const [navigation] = performance.getEntriesByType ? performance.getEntriesByType("navigation") : [];
  if (navigation) return navigation.type === "reload";
  return performance.navigation && performance.navigation.type === 1;
}

function clearConditionUrl() {
  if (!window.location.search) return;
  window.history.replaceState({}, "", `${window.location.pathname}${window.location.hash}`);
}

function readInitialFormConditions() {
  if (!isReloadNavigation()) return readConditionsFromUrl();
  clearConditionUrl();
  return defaultConditions;
}

function buildConditionsQuery(conditions) {
  const params = new URLSearchParams();
  if (conditions.taste) params.set("taste", conditions.taste);
  if (conditions.time) params.set("time", conditions.time);
  if (conditions.temperature) params.set("temperature", conditions.temperature);
  if (conditions.dishType) params.set("dishType", conditions.dishType);
  if (conditions.mainIngredient) params.set("mainIngredient", conditions.mainIngredient);
  if (conditions.noKnife) params.set("noKnife", "1");
  if (conditions.noHeat) params.set("noHeat", "1");
  return params.toString();
}

function buildPageUrl(page, conditions) {
  const query = buildConditionsQuery(conditions);
  return query ? `${page}?${query}` : page;
}

function isSwipeResultRequest() {
  return new URLSearchParams(window.location.search).get("source") === "swipe";
}

function readSwipeSession() {
  if (!isSwipeResultRequest()) return null;

  try {
    const raw = sessionStorage.getItem("recipeSwipeSession");
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn("failed to read swipe session", error);
    return null;
  }
}

function applyConditionsToForm(conditions) {
  if (!form) return;

  ["taste", "time", "temperature", "dishType", "mainIngredient"].forEach((name) => {
    form.querySelectorAll(`input[name="${name}"]`).forEach((input) => {
      input.checked = false;
    });
    const input = form.querySelector(`input[name="${name}"][value="${conditions[name]}"]`);
    if (input) input.checked = true;
  });

  const noKnife = form.querySelector('input[name="noKnife"]');
  const noHeat = form.querySelector('input[name="noHeat"]');
  if (noKnife) noKnife.checked = conditions.noKnife;
  if (noHeat) noHeat.checked = conditions.noHeat;
}

function goToResults() {
  window.location.href = buildPageUrl("results.html", readConditions());
}

function getConditionFieldset(name) {
  const input = form ? form.querySelector(`input[name="${name}"]`) : null;
  return input ? input.closest("fieldset") : null;
}

function getMissingRequiredGroups() {
  if (!form) return [];
  return requiredConditionGroups.filter((name) => !form.querySelector(`input[name="${name}"]:checked`));
}

function setRequiredGroupState(name, isMissing) {
  const fieldset = getConditionFieldset(name);
  if (!fieldset) return;

  const segmented = fieldset.querySelector(".segmented");
  fieldset.classList.toggle("is-required-missing", isMissing);
  if (segmented) segmented.setAttribute("aria-invalid", isMissing ? "true" : "false");

  let message = fieldset.querySelector(".required-message");
  if (isMissing && !message) {
    message = document.createElement("p");
    message.className = "required-message";
    message.textContent = "選択してください";
    fieldset.appendChild(message);
  } else if (!isMissing && message) {
    message.remove();
  }
}

function updateRequiredWarnings() {
  const missingGroups = new Set(getMissingRequiredGroups());
  requiredConditionGroups.forEach((name) => {
    setRequiredGroupState(name, missingGroups.has(name));
  });
  return missingGroups;
}

function attemptGoToResults() {
  const missingGroups = updateRequiredWarnings();
  if (missingGroups.size > 0) {
    const firstMissingFieldset = getConditionFieldset(Array.from(missingGroups)[0]);
    if (firstMissingFieldset) {
      firstMissingFieldset.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return;
  }

  goToResults();
}

function hasActiveConditions(conditions) {
  return Boolean(
    conditions.taste ||
    conditions.time ||
    conditions.temperature ||
    conditions.dishType ||
    conditions.mainIngredient ||
    conditions.noKnife ||
    conditions.noHeat
  );
}

function getRandomRecommendations(recipeList) {
  const shuffled = recipeList.slice();
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled.map((recipe) => ({
    ...recipe,
    score: 0,
    reasons: ["条件なしでランダムに選びました"]
  }));
}

function scoreRecipe(recipe, conditions) {
  let score = 0;
  const reasons = [];

  const richnessProfile = getTentativeRichnessProfile(recipe);
  if (conditions.taste && preferredIngredientTasteScore[conditions.taste]) {
    const tasteScore = Math.max(
      0,
      28 - Math.abs(preferredIngredientTasteScore[conditions.taste] - richnessProfile.score) * 4
    );
    score += tasteScore;
    if (tasteScore >= 18) reasons.push(`味の傾向が「${labels.taste[conditions.taste]}」に近い`);
  }

  if (conditions.time && timeDistance[conditions.time]) {
    const timeScore = Math.max(0, 22 - timeDistance[conditions.time][recipe.time] * 9);
    score += timeScore;
    if (timeScore >= 13) reasons.push(`調理時間が「${labels.time[conditions.time]}」に合う`);
  }

  if (conditions.temperature && getRecipeTemperature(recipe) === conditions.temperature) {
    score += 16;
    reasons.push(`${labels.temperature[conditions.temperature]}料理として作りやすい`);
  }

  if (conditions.dishType) {
    const dishType = getDishType(recipe);
    if (dishType === conditions.dishType) {
      score += 22;
      reasons.push(`料理タイプが「${labels.dishType[conditions.dishType]}」に合う`);
    } else {
      score -= 8;
    }
  }

  if (conditions.mainIngredient) {
    const mainIngredient = getMainIngredientType(recipe);
    const ingredientTypes = getMainIngredientTypes(recipe);
    if (mainIngredient === conditions.mainIngredient) {
      score += 22;
      reasons.push(`中心食材が「${labels.mainIngredient[conditions.mainIngredient]}」に合う`);
    } else if (ingredientTypes.includes(conditions.mainIngredient)) {
      score += 16;
      reasons.push(`食材に「${labels.mainIngredient[conditions.mainIngredient]}」を含む`);
    } else {
      score -= 8;
    }
  }

  const loadBonus = Math.max(0, 14 - recipe.effort * 3 - recipe.dishes * 2);
  score += loadBonus;
  if (recipe.effort <= 2 && recipe.dishes <= 2) reasons.push("工程数と洗い物が少なめ");

  if (conditions.noKnife) {
    if (!recipe.knife) {
      score += 14;
      reasons.push("包丁を使わずに作れる");
    } else {
      score -= 18;
    }
  }

  if (conditions.noHeat) {
    if (!recipe.heat) {
      score += 14;
      reasons.push("火を使わずに作れる");
    } else {
      score -= 18;
    }
  }

  score += Math.max(0, 7 - recipe.oil);

  return {
    ...recipe,
    score: Math.max(0, Math.round(score)),
    reasons: reasons.slice(0, 4)
  };
}

function matchesHardOptions(recipe, conditions) {
  if (excludedRecipeIds.has(recipe.videoId)) return false;
  if (conditions.temperature && getRecipeTemperature(recipe) !== conditions.temperature) return false;
  if (conditions.dishType && getDishType(recipe) !== conditions.dishType) return false;
  if (conditions.mainIngredient && !getMainIngredientTypes(recipe).includes(conditions.mainIngredient)) return false;
  if (conditions.noKnife && recipe.knife) return false;
  if (conditions.noHeat && recipe.heat) return false;
  return true;
}

function matchesSwipeOptions(recipe, conditions) {
  if (excludedRecipeIds.has(recipe.videoId)) return false;
  if (conditions.temperature && getRecipeTemperature(recipe) !== conditions.temperature) return false;
  if (conditions.mainIngredient && !getMainIngredientTypes(recipe).includes(conditions.mainIngredient)) return false;
  return true;
}

function recipeHasAnyTag(recipe, tags) {
  const recipeTags = new Set(recipe.detailedIngredients || []);
  return tags.some((tag) => recipeTags.has(tag));
}

function getDishType(recipe) {
  const text = `${recipe.title || ""} ${recipe.description || ""}`;
  const breadText = text.replace(/フライパン|ワンパン|パン粉/g, "");
  const staple = recipe.featureTags?.staple || "";
  const dishShape = recipe.featureTags?.dishShape || "";

  if (staple === "麺" || dishShape === "麺料理" || recipeHasAnyTag(recipe, dishTypeTagGroups.noodle) || /麺|うどん|そば|蕎麦|パスタ|ラーメン|そうめん|素麺|焼きそば|ビーフン|フォー|春雨/.test(text)) {
    return "noodle";
  }

  if (staple === "パン" || dishShape === "パン料理" || /食パン|パン(?!粉|チ)|トースト|サンド|バーガー|ピザ|ホットドッグ/.test(breadText)) {
    return "bread";
  }

  if (staple === "ご飯" || ["丼", "丼以外のご飯もの", "ご飯もの"].includes(dishShape) || recipeHasAnyTag(recipe, dishTypeTagGroups.rice)) {
    return "rice";
  }

  if (/汁|スープ|味噌汁|みそ汁|吸い物|鍋|チゲ|シチュー|ポタージュ|豚汁|おでん|湯豆腐/.test(text)) {
    return "soup";
  }

  if (/サラダ|冷奴|冷やっこ|冷しゃぶ|カプレーゼ|マリネ|カルパッチョ|酢の物|和え物|おひたし|ナムル/.test(text)) {
    return "coldDish";
  }

  if (["主菜", "副菜", "煮込み"].includes(dishShape)) return "side";
  return "other";
}

function getRecipeTemperature(recipe) {
  const dishType = getDishType(recipe);
  if (dishType === "rice" || dishType === "bread") return "warm";
  return recipe.temperature;
}

function getMainIngredientType(recipe) {
  const text = `${recipe.title || ""} ${recipe.description || ""}`;
  if (/オムライス|チャーハン|炒飯/.test(text)) return "egg";
  if (recipeHasAnyTag(recipe, mainIngredientTagGroups.meat)) return "meat";
  if (recipeHasAnyTag(recipe, mainIngredientTagGroups.fish)) return "fish";
  if (recipeHasAnyTag(recipe, mainIngredientTagGroups.egg)) return "egg";
  if (recipeHasAnyTag(recipe, mainIngredientTagGroups.soy)) return "soy";
  if (recipeHasAnyTag(recipe, mainIngredientTagGroups.vegetable)) return "vegetable";
  return "other";
}

function getMainIngredientTypes(recipe) {
  const types = [];
  Object.entries(mainIngredientTagGroups).forEach(([type, tags]) => {
    if (recipeHasAnyTag(recipe, tags)) types.push(type);
  });
  return types.length ? types : ["other"];
}

function getSelectedIngredientProfile(selectedIds) {
  const categoryIds = new Set();
  const tagIds = new Set();

  selectedIds.forEach((id) => {
    if (ingredientTasteCategoryIds.has(id)) {
      categoryIds.add(id);
    }

    const category = ingredientTasteCategoryByTag[id];
    if (category) {
      tagIds.add(id);
      categoryIds.add(category.id);
    }
  });

  return {
    categoryIds: Array.from(categoryIds),
    tagIds: Array.from(tagIds)
  };
}

function getTrustedUrl(rawUrl, allowedHosts) {
  try {
    const url = new URL(rawUrl);
    if (url.protocol !== "https:") return "";
    if (!allowedHosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`))) return "";
    return url.href;
  } catch {
    return "";
  }
}

function getTrustedYoutubeUrl(rawUrl) {
  return getTrustedUrl(rawUrl, ["youtube.com", "youtu.be"]);
}

function getTrustedVideoUrl(rawUrl) {
  return getTrustedUrl(rawUrl, ["youtube.com", "youtu.be", "instagram.com", "tiktok.com", "vt.tiktok.com"]);
}

function getTrustedThumbnailUrl(rawUrl) {
  return getTrustedUrl(rawUrl, ["ytimg.com"]);
}

function getVideoPlatform(recipe) {
  return String(recipe.platform || "youtube").toLowerCase();
}

function buildVideoUrl(recipe) {
  const trustedRecipeUrl = getTrustedVideoUrl(recipe.videoUrl || recipe.url || "");
  if (trustedRecipeUrl) return trustedRecipeUrl;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${recipe.creator} ${recipe.title}`)}`;
}

function buildYoutubeUrl(recipe) {
  return buildVideoUrl(recipe);
}

function getYoutubeVideoId(recipe) {
  if (getVideoPlatform(recipe) !== "youtube") return "";
  if (recipe.externalId) return recipe.externalId;
  if (recipe.videoId) return recipe.videoId;
  const source = recipe.videoUrl || recipe.url || "";
  const match = source.match(/(?:shorts\/|youtu\.be\/|v=)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : "";
}

function getYoutubeThumbnail(recipe) {
  const trustedThumbnailUrl = getTrustedThumbnailUrl(recipe.thumbnailUrl || "");
  if (trustedThumbnailUrl) return trustedThumbnailUrl;
  const videoId = getYoutubeVideoId(recipe);
  if (!videoId) {
    return "assets/hero-illustration.svg";
  }
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

function buildYoutubeEmbedUrl(recipe, autoplay = false) {
  const videoId = getYoutubeVideoId(recipe);
  if (!videoId) return "";
  const params = new URLSearchParams({
    rel: "0",
    playsinline: "1",
    modestbranding: "1"
  });
  if (autoplay) params.set("autoplay", "1");
  if (/^https?:$/.test(window.location.protocol) && window.location.origin) {
    params.set("origin", window.location.origin);
  }
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

function createYoutubeIframe(recipe, autoplay = false) {
  const embedUrl = buildYoutubeEmbedUrl(recipe, autoplay);
  if (!embedUrl) return null;

  const iframe = document.createElement("iframe");
  iframe.src = embedUrl;
  iframe.title = recipe.title;
  iframe.loading = "lazy";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  return iframe;
}

function loadVideoIntoFrame(videoFrame, loadButton, recipe) {
  const iframe = createYoutubeIframe(recipe, true);
  if (!iframe) {
    window.open(buildVideoUrl(recipe), "_blank", "noopener");
    return;
  }

  loadButton.hidden = true;
  videoFrame.classList.add("is-playing");
  videoFrame.appendChild(iframe);
}

function getIngredientTasteProfile(recipe) {
  const tags = recipe.detailedIngredients || [];
  const categories = [];
  const seenCategoryIds = new Set();
  const materialScores = [];

  tags.forEach((tag) => {
    const category = ingredientTasteCategoryByTag[tag];
    if (category) {
      materialScores.push(category.score);
      if (!seenCategoryIds.has(category.id)) {
        seenCategoryIds.add(category.id);
        categories.push(category);
      }
      return;
    }
    if (fallbackMaterialScoreByTag[tag]) {
      materialScores.push(fallbackMaterialScoreByTag[tag]);
    }
  });

  if (materialScores.length === 0) {
    return {
      score: 5,
      categoryIds: [],
      categories: ["未分類"]
    };
  }

  const average = materialScores.reduce((sum, score) => sum + score, 0) / materialScores.length;
  return {
    score: Math.round(average * 10) / 10,
    categoryIds: categories.map((category) => category.id),
    categories: categories
      .slice()
      .sort((a, b) => a.score - b.score)
      .map((category) => category.label)
  };
}

function getCreatorTasteScore(recipe) {
  const text = `${recipe.creator || ""} ${recipe.style || ""}`;
  if (/リュウジ|バズレシピ|だれウマ|まるみ|がっつり|ガッツリ|濃い/.test(text)) return 8;
  if (/コウケンテツ|Koh|Kurashiru|クラシル|家庭|丁寧/.test(text)) return 5;
  if (/デリッシュ|DELISH|macaroni|マカロニ|初心者|簡単/.test(text)) return 4;
  if (/ダイエット|さっぱり|ヘルシー/.test(text)) return 3;
  return 5;
}

function getTentativeRichnessProfile(recipe) {
  const material = getIngredientTasteProfile(recipe).score;
  const oil = Math.max(1, Math.min(10, (recipe.oil || 3) * 2));
  const creator = getCreatorTasteScore(recipe);

  // 仮モデル:
  // 味スコア = 0.5 * 材料 + 0.4 * 油感 + 0.1 * 投稿者
  const score = material * 0.5 + oil * 0.4 + creator * 0.1;
  return {
    score: Math.round(score * 10) / 10,
    material,
    oil,
    creator
  };
}

function openIngredientDialog() {
  if (!ingredientDialog) return;
  ingredientDialog.hidden = false;
  document.body.classList.add("dialog-open");
}

function closeIngredientDialog() {
  if (!ingredientDialog) return;
  ingredientDialog.hidden = true;
  document.body.classList.remove("dialog-open");
}

function openVideoDialog(recipe) {
  if (!videoDialog || !videoDialogTitle || !videoFrameWrap) return;

  const iframe = createYoutubeIframe(recipe, true);
  if (!iframe) {
    window.open(buildVideoUrl(recipe), "_blank", "noopener");
    return;
  }

  videoDialogTitle.textContent = recipe.title;
  videoFrameWrap.innerHTML = "";
  videoFrameWrap.appendChild(iframe);

  videoDialog.hidden = false;
  document.body.classList.add("dialog-open");
}

function closeVideoDialogModal() {
  if (!videoDialog || !videoFrameWrap) return;
  videoDialog.hidden = true;
  videoFrameWrap.innerHTML = "";
  document.body.classList.remove("dialog-open");
}

function renderSelectedIngredients(conditions) {
  if (!selectedIngredients || !ingredientCount) return;

  selectedIngredients.innerHTML = "";

  const visibleSelection = getVisibleSelectedIngredients(conditions.ingredients);

  if (visibleSelection.length === 0) {
    ingredientCount.textContent = "未選択";
    const empty = document.createElement("span");
    empty.textContent = "カテゴリ未選択";
    selectedIngredients.appendChild(empty);
    return;
  }

  ingredientCount.textContent = `${visibleSelection.length}件`;
  const visibleIngredients = visibleSelection.slice(0, 8);
  visibleIngredients.forEach((item) => {
    const chip = document.createElement("span");
    chip.textContent = labels.ingredients[item] || item;
    selectedIngredients.appendChild(chip);
  });

  if (visibleSelection.length > visibleIngredients.length) {
    const more = document.createElement("span");
    more.textContent = `+${visibleSelection.length - visibleIngredients.length}`;
    selectedIngredients.appendChild(more);
  }
}

function renderSummary(conditions, swipeSession = null) {
  if (!summaryStrip) return;

  const swipeGenres = swipeSession?.profile?.genres || [];
  const swipeDishTypes = swipeSession?.profile?.dishTypes || [];
  const tags = [
    conditions.taste ? labels.taste[conditions.taste] : "",
    conditions.time ? labels.time[conditions.time] : "",
    conditions.temperature ? labels.temperature[conditions.temperature] : "",
    swipeGenres.length > 0
      ? `ジャンル: ${swipeGenres.map((genre) => labels.genre[genre] || genre).join(" / ")}`
      : "",
    swipeDishTypes.length > 0
      ? `料理タイプ: ${swipeDishTypes.map((type) => labels.dishType[type]).filter(Boolean).join(" / ")}`
      : conditions.dishType ? labels.dishType[conditions.dishType] : "",
    !swipeSession && conditions.mainIngredient ? labels.mainIngredient[conditions.mainIngredient] : ""
  ].filter(Boolean);

  if (conditions.noKnife) tags.push("包丁なし");
  if (conditions.noHeat) tags.push("火なし");

  summaryStrip.innerHTML = "";
  tags.forEach((tag) => {
    const element = document.createElement("span");
    element.textContent = tag;
    summaryStrip.appendChild(element);
  });
}

function getCategoryGroups() {
  if (!ingredientDialog) return Object.keys(ingredientChoiceIdsByGroup);

  return Array.from(ingredientDialog.querySelectorAll("[data-category-toggle]"))
    .map((input) => input.dataset.categoryToggle)
    .filter(Boolean);
}

function getCategoryItems(groupId) {
  if (!ingredientDialog) return [];

  return Array.from(ingredientDialog.querySelectorAll("[data-category-item]"))
    .filter((input) => input.dataset.categoryItem.split(/\s+/).includes(groupId));
}

function getCategoryItemIds(groupId) {
  const domItems = getCategoryItems(groupId).map((input) => input.value);
  if (domItems.length > 0) return domItems;
  return ingredientChoiceIdsByGroup[groupId] || [];
}

function syncCategoryToggle(groupId) {
  if (!ingredientDialog) return;

  const toggle = ingredientDialog.querySelector(`[data-category-toggle="${groupId}"]`);
  const items = getCategoryItems(groupId);
  if (!toggle || items.length === 0) return;

  const checkedCount = items.filter((input) => input.checked).length;
  toggle.checked = checkedCount === items.length;
  toggle.indeterminate = checkedCount > 0 && checkedCount < items.length;
}

function syncAllCategoryToggles() {
  getCategoryGroups().forEach(syncCategoryToggle);
}

function getVisibleSelectedIngredients(selectedIds) {
  const selectedSet = new Set(selectedIds);
  const hiddenIds = new Set();
  const visibleIds = [];

  getCategoryGroups().forEach((groupId) => {
    if (!selectedSet.has(groupId)) return;

    getCategoryItemIds(groupId).forEach((id) => hiddenIds.add(id));

    if (labels.ingredients[groupId]) {
      visibleIds.push(groupId);
    }
  });

  selectedIds.forEach((id) => {
    if (!hiddenIds.has(id) && !visibleIds.includes(id)) {
      visibleIds.push(id);
    }
  });

  return visibleIds;
}

function renderResultPreviews(scoredRecipes) {
  if (!resultJumpNav) return;

  resultJumpNav.querySelectorAll("[data-result-preview]").forEach((link, index) => {
    const recipe = scoredRecipes[index];
    link.hidden = !recipe;
    if (!recipe) return;

    const image = link.querySelector("img");
    link.setAttribute("aria-label", `候補${index + 1}「${recipe.title}」へ移動`);
    if (!image) return;

    delete image.dataset.fallbackApplied;
    image.src = getYoutubeThumbnail(recipe);
    image.onerror = () => {
      const videoId = getYoutubeVideoId(recipe);
      if (videoId && !image.dataset.fallbackApplied) {
        image.dataset.fallbackApplied = "true";
        image.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
      }
    };
  });
}

function renderCards(scoredRecipes, emptyMessage = "条件に合う動画が見つかりませんでした。条件を少しゆるめて検索してください。") {
  if (!recommendations || !template) return;

  recommendations.innerHTML = "";
  renderResultPreviews(scoredRecipes.slice(0, 3));
  lastDisplayedRecipes = scoredRecipes.slice(0, 3);

  if (scoredRecipes.length === 0) {
    if (resultJumpNav) resultJumpNav.hidden = true;
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = emptyMessage;
    recommendations.appendChild(empty);
    return;
  }

  if (resultJumpNav) resultJumpNav.hidden = false;

  scoredRecipes.slice(0, 3).forEach((recipe, index) => {
    const card = template.content.cloneNode(true);
    const article = card.querySelector(".recipe-card");
    const videoFrame = card.querySelector(".card-video-frame");
    const videoLoadButton = card.querySelector(".video-load-button");
    const image = card.querySelector("img");
    const rank = card.querySelector(".rank-badge");
    const creator = card.querySelector(".creator");
    const score = card.querySelector(".score");
    const title = card.querySelector("h3");
    const description = card.querySelector(".description");
    const metaRow = card.querySelector(".meta-row");
    const reasonBox = card.querySelector(".reason-box");
    const youtubeLink = card.querySelector(".youtube-link");
    const videoUrl = buildVideoUrl(recipe);

    article.id = `recipe-${index + 1}`;
    article.tabIndex = -1;
    article.setAttribute("aria-label", `推薦動画 ${index + 1}: ${recipe.title}`);
    article.style.setProperty("--rank", index + 1);
    image.src = getYoutubeThumbnail(recipe);
    image.alt = `${recipe.title}の動画サムネイル`;
    image.addEventListener("error", () => {
      const videoId = getYoutubeVideoId(recipe);
      if (videoId && !image.dataset.fallbackApplied) {
        image.dataset.fallbackApplied = "true";
        image.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
      }
    });
    videoLoadButton.addEventListener("click", () => {
      loadVideoIntoFrame(videoFrame, videoLoadButton, recipe);
    });
    rank.textContent = `#${index + 1}`;
    creator.textContent = recipe.creator;
    score.textContent = "おすすめ";
    title.textContent = recipe.title;
    description.textContent = recipe.description;

    [
      labels.taste[recipe.taste],
      labels.time[recipe.time],
      labels.temperature[getRecipeTemperature(recipe)],
      `油${recipe.oil}/5`,
      `負荷${recipe.effort}/5`,
      `洗い物${recipe.dishes}`
    ].forEach((text) => {
      const pill = document.createElement("span");
      pill.textContent = text;
      metaRow.appendChild(pill);
    });

    const reasonText = recipe.reasons.length > 0
      ? recipe.reasons.join("。") + "。"
      : "条件に合いやすい候補です。";
    reasonBox.textContent = `${reasonText} 料理タイプ: ${labels.dishType[getDishType(recipe)]} / 中心食材: ${labels.mainIngredient[getMainIngredientType(recipe)]}`;

    youtubeLink.href = videoUrl;
    youtubeLink.textContent = getVideoPlatform(recipe) === "youtube" ? "YouTubeで開く" : "動画を開く";
    recommendations.appendChild(card);
  });
}

function sanitizeResearchFormValue(value) {
  return String(value ?? "")
    .replace(/\r?\n/g, " ")
    .replace(/\|/g, "｜")
    .trim();
}

function formatResearchSwipeResults(swipeSession) {
  return (swipeSession?.results || []).map((result, index) => [
    result.order || index + 1,
    sanitizeResearchFormValue(result.dish_id),
    sanitizeResearchFormValue(result.dish_name),
    result.action === "like" ? "like" : "dislike"
  ].join("|")).join("\n");
}

function formatResearchSwipeProfile(swipeSession) {
  const profile = swipeSession?.profile || {};
  const genres = Array.isArray(profile.genres) ? profile.genres.join("/") : "";
  const dishTypes = Array.isArray(profile.dishTypes)
    ? profile.dishTypes.map((value) => labels.dishType[value] || value).join("/")
    : "";
  return [
    `味=${labels.taste[profile.taste] || profile.taste || "未判定"}`,
    `温度=${labels.temperature[profile.temperature] || profile.temperature || "未判定"}`,
    `ジャンル=${genres || "未判定"}`,
    `料理タイプ=${dishTypes || "未判定"}`
  ].join(" / ");
}

function formatResearchRecommendations(displayedRecipes) {
  const sets = recommendationHistory.length > 0
    ? recommendationHistory
    : [(displayedRecipes || []).slice(0, 3)];
  const rows = [`再提案回数=${Math.max(0, sets.length - 1)}`];

  sets.forEach((recipeSet, setIndex) => {
    recipeSet.forEach((recipe, index) => {
      rows.push([
        `候補${setIndex + 1}-#${index + 1}`,
        sanitizeResearchFormValue(recipe.videoId),
        sanitizeResearchFormValue(recipe.title)
      ].join("|"));
    });
  });

  return rows.join("\n");
}

function getResearchAutomaticValues(swipeSession, displayedRecipes) {
  const fallbackSessionId = `survey-${sanitizeResearchFormValue(swipeSession?.createdAt) || "unknown"}`;
  return {
    responseId: swipeSession?.sessionId || fallbackSessionId,
    experimentVersion: swipeSession?.experimentVersion || "balanced-random-segmented-v2",
    initialDesiredDish: "",
    swipeResults: formatResearchSwipeResults(swipeSession),
    swipeProfile: formatResearchSwipeProfile(swipeSession),
    recommendations: formatResearchRecommendations(displayedRecipes)
  };
}

function getResearchPreferenceClarity(swipeSession) {
  return swipeSession?.preferenceClarity === "direction_only" ? "direction_only" : "undecided";
}

function formatResearchParticipantContext(swipeSession, outcome = "") {
  const clarity = getResearchPreferenceClarity(swipeSession);
  const clarityLabel = swipeSession?.preferenceClarityLabel
    || (clarity === "direction_only"
      ? "食べたい方向性はあるが、料理は決まっていない"
      : "何を食べたいかほとんど決まっていない");
  const directions = Array.isArray(swipeSession?.initialDirections)
    ? swipeSession.initialDirections.join("/")
    : "";
  return [
    `開始状態=${clarityLabel}`,
    `事前方向性=${directions || "なし"}`,
    `スワイプ後評価=${outcome || "未回答"}`
  ].join(" / ");
}

function renderResearchFeedback(swipeSession) {
  if (!researchFeedbackPanel || !swipeSession) return;

  const clarity = getResearchPreferenceClarity(swipeSession);
  const isDirectionOnly = clarity === "direction_only";
  const totalQuestions = isDirectionOnly ? 9 : 8;
  researchFeedbackPanel.hidden = false;
  if (researchFeedbackLead) {
    researchFeedbackLead.textContent = isDirectionOnly
      ? "最初に考えていた方向性を、スワイプで具体化できたか教えてください。"
      : "スワイプによって、食べたい方向性を見つけられたか教えてください。";
  }
  if (researchStartingStateText) {
    researchStartingStateText.textContent = swipeSession.preferenceClarityLabel
      || (isDirectionOnly
        ? "食べたい方向性はあるが、料理は決まっていない"
        : "何を食べたいかほとんど決まっていない");
  }
  if (researchStartingDirections) {
    const directions = Array.isArray(swipeSession.initialDirections)
      ? swipeSession.initialDirections.filter(Boolean)
      : [];
    researchStartingDirections.hidden = directions.length === 0;
    researchStartingDirections.textContent = directions.length > 0
      ? `最初の方向性: ${directions.join("・")}`
      : "";
  }
  researchFeedbackForm?.querySelectorAll("[data-research-branch]").forEach((fieldset) => {
    const isActive = fieldset.dataset.researchBranch === clarity;
    fieldset.hidden = !isActive;
    fieldset.querySelectorAll("input").forEach((input, index) => {
      input.required = isActive && index === 0;
      if (!isActive) input.checked = false;
    });
  });
  researchFeedbackForm?.querySelectorAll(
    ".research-question-progress[data-step-direction], .research-question-progress[data-step-undecided]"
  ).forEach((label) => {
    const step = isDirectionOnly ? label.dataset.stepDirection : label.dataset.stepUndecided;
    label.textContent = `質問 ${step} / ${totalQuestions}`;
  });
  if (researchDishOptions) {
    const dishNames = [...new Set(
      (swipeSession.results || []).map((result) => result.dish_name).filter(Boolean)
    )];
    researchDishOptions.innerHTML = "";
    [...dishNames, "近いものはなかった"].forEach((dishName) => {
      const option = document.createElement("option");
      option.value = dishName;
      researchDishOptions.appendChild(option);
    });
  }
}

function buildResearchFormValues() {
  const swipeSession = readSwipeSession();
  if (!researchFeedbackForm || !swipeSession) return null;

  const formData = new FormData(researchFeedbackForm);
  const swipeDecisionFactors = formData.getAll("swipeDecisionFactors");
  const swipeCountOpinion = formData.get("swipeCountOpinion") || "";
  const usability = formData.get("usability") || "";
  const clarity = getResearchPreferenceClarity(swipeSession);
  const narrowingSuccess = formData.get("narrowingSuccess") || "";
  const discoverySuccess = formData.get("discoverySuccess") || "";
  const outcome = clarity === "direction_only" ? narrowingSuccess : discoverySuccess;
  const automaticValues = getResearchAutomaticValues(swipeSession, lastDisplayedRecipes);
  const participantContext = formatResearchParticipantContext(swipeSession, outcome);
  return {
    ...automaticValues,
    initialDesiredDish: participantContext,
    swipeProfile: `${automaticValues.swipeProfile} / ${participantContext}`,
    startState: clarity,
    initialDirections: swipeSession.initialDirections || [],
    narrowingSuccess,
    discoverySuccess,
    closestDisplayedDish: (formData.get("closestDisplayedDish") || "").toString().trim(),
    swipeDecisionFactors,
    swipeDecisionFactorsOther: swipeDecisionFactors.includes("__other_option__")
      ? (formData.get("swipeDecisionFactorsOther") || "").toString().trim()
      : "",
    desiredRecipeCount: formData.get("desiredRecipeCount") || "",
    swipeCountOpinion,
    usability,
    improvements: (formData.get("improvements") || "").toString().trim()
  };
}

function validateResearchFeedback() {
  if (!researchFeedbackForm) return false;

  const factorInputs = [...researchFeedbackForm.querySelectorAll('input[name="swipeDecisionFactors"]')];
  const checkedFactors = factorInputs.filter((input) => input.checked);
  const factorMessage = checkedFactors.length === 0
    ? "重視したものを1つ以上選択してください。"
    : checkedFactors.length > 2
      ? "重視したものは2つまで選択できます。"
      : "";

  if (factorInputs[0]) factorInputs[0].setCustomValidity(factorMessage);
  if (swipeDecisionFactorsError) {
    swipeDecisionFactorsError.hidden = !factorMessage;
    swipeDecisionFactorsError.textContent = factorMessage;
  }

  const otherPairs = [
    ["swipeDecisionFactors", "swipeDecisionFactorsOther"]
  ];

  otherPairs.forEach(([choiceName, textName]) => {
    const otherChoice = researchFeedbackForm.querySelector(
      `input[name="${choiceName}"][value="__other_option__"]`
    );
    const otherInput = researchFeedbackForm.querySelector(`input[name="${textName}"]`);
    if (!otherInput) return;
    otherInput.setCustomValidity(
      otherChoice?.checked && !otherInput.value.trim() ? "その他の内容を入力してください。" : ""
    );
  });

  return researchFeedbackForm.reportValidity();
}

function updateSwipeDecisionFactorState() {
  if (!researchFeedbackForm) return;
  const factorInputs = [...researchFeedbackForm.querySelectorAll('input[name="swipeDecisionFactors"]')];
  const checkedCount = factorInputs.filter((input) => input.checked).length;
  const limitReached = checkedCount >= 2;
  factorInputs.forEach((input) => {
    input.disabled = !input.checked && limitReached;
  });
  if (factorInputs[0] && checkedCount > 0) factorInputs[0].setCustomValidity("");
  if (swipeDecisionFactorsError && checkedCount > 0) {
    swipeDecisionFactorsError.hidden = true;
    swipeDecisionFactorsError.textContent = "";
  }
}

function submitResearchGoogleForm(values) {
  const responseUrl = window.SURVEY_FORM_RESPONSE_URL || "";
  const fields = window.SURVEY_FORM_FIELDS || {};
  if (!responseUrl || !researchSubmitFrame) return false;

  const submissionForm = document.createElement("form");
  submissionForm.method = "post";
  submissionForm.action = responseUrl;
  submissionForm.target = researchSubmitFrame.name;
  submissionForm.hidden = true;

  Object.entries(values).forEach(([key, value]) => {
    if (!fields[key]) return;
    const fieldValues = Array.isArray(value) ? value : [value];
    fieldValues.forEach((fieldValue) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = fields[key];
      input.value = fieldValue;
      submissionForm.appendChild(input);
    });
  });

  document.body.appendChild(submissionForm);
  researchSubmissionPending = true;
  submissionForm.submit();
  submissionForm.remove();
  return true;
}

function showResearchSaveNote(message) {
  if (!researchSaveNote) return;
  researchSaveNote.hidden = false;
  researchSaveNote.textContent = message;
}

function scoreRecipeForSwipe(recipe, conditions, profile) {
  const scored = scoreRecipe(recipe, {
    ...conditions,
    time: "",
    dishType: "",
    mainIngredient: ""
  });
  const genre = getRecipeGenre(recipe);
  const dishType = getDishType(recipe);

  if (profile.genres && profile.genres.includes(genre)) {
    scored.score += 18;
    scored.reasons = [
      `食べたい料理ジャンル「${labels.genre[genre] || genre}」の候補`,
      ...scored.reasons
    ].slice(0, 4);
  }

  if (profile.dishTypes && profile.dishTypes.includes(dishType)) {
    scored.score += 22;
    scored.reasons = [
      `食べたい料理タイプ「${labels.dishType[dishType]}」の候補`,
      ...scored.reasons
    ].slice(0, 4);
  }

  return scored;
}

const swipeRecommendationRandomPoolSize = 30;

function getRecipeGenre(recipe) {
  return recipe.featureTags?.genre || "その他";
}

function pickRandomRecipe(scoredRecipes, selectedIds, predicate = () => true) {
  const pool = scoredRecipes
    .filter((recipe) => !selectedIds.has(recipe.videoId) && predicate(recipe))
    .slice(0, swipeRecommendationRandomPoolSize);
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

function addSelectedRecipe(selected, selectedIds, recipe) {
  if (!recipe || selectedIds.has(recipe.videoId)) return false;
  selected.push(recipe);
  selectedIds.add(recipe.videoId);
  return true;
}

function hasDifferentGenreCandidate(scoredRecipes, selectedIds, baseGenre) {
  return scoredRecipes.some((recipe) => !selectedIds.has(recipe.videoId) && getRecipeGenre(recipe) !== baseGenre);
}

function hasDifferentDishTypeCandidate(scoredRecipes, selectedIds, baseDishType) {
  return scoredRecipes.some((recipe) => !selectedIds.has(recipe.videoId) && getDishType(recipe) !== baseDishType);
}

function selectDiverseSwipeRecommendations(scoredRecipes, omittedRecipeIds = new Set()) {
  const selected = [];
  const selectedIds = new Set(omittedRecipeIds);
  const first = pickRandomRecipe(scoredRecipes, selectedIds);

  if (!addSelectedRecipe(selected, selectedIds, first)) return [];

  const firstGenre = getRecipeGenre(first);
  const firstDishType = getDishType(first);
  const differentGenre = hasDifferentGenreCandidate(scoredRecipes, selectedIds, firstGenre)
    ? pickRandomRecipe(scoredRecipes, selectedIds, (recipe) => getRecipeGenre(recipe) !== firstGenre)
    : pickRandomRecipe(scoredRecipes, selectedIds);
  addSelectedRecipe(selected, selectedIds, differentGenre);

  const differentDishType = hasDifferentDishTypeCandidate(scoredRecipes, selectedIds, firstDishType)
    ? pickRandomRecipe(scoredRecipes, selectedIds, (recipe) => getDishType(recipe) !== firstDishType)
    : pickRandomRecipe(scoredRecipes, selectedIds);
  addSelectedRecipe(selected, selectedIds, differentDishType);

  while (selected.length < 3) {
    const usedGenres = new Set(selected.map(getRecipeGenre));
    const usedDishTypes = new Set(selected.map(getDishType));
    const diverseCandidate = pickRandomRecipe(
      scoredRecipes,
      selectedIds,
      (recipe) => !usedGenres.has(getRecipeGenre(recipe)) && !usedDishTypes.has(getDishType(recipe))
    );
    const fallbackCandidate = diverseCandidate || pickRandomRecipe(scoredRecipes, selectedIds);
    if (!addSelectedRecipe(selected, selectedIds, fallbackCandidate)) break;
  }

  return selected;
}

const swipeDishMatchRules = {
  omelette_rice: { any: ["オムライス"] },
  ramen: { any: ["ラーメン"] },
  oyakodon: { any: ["親子丼"] },
  ginger_pork: { any: ["生姜焼き", "しょうが焼き"] },
  yakisoba: { any: ["焼きそば", "焼そば"] },
  seafood_pasta: {
    allOfAny: [
      ["パスタ", "スパゲッティ", "スパゲティ"],
      ["魚介", "シーフード", "海鮮", "えび", "エビ", "海老", "あさり", "アサリ", "ホタテ", "帆立", "いか", "イカ", "たこ", "タコ", "ツナ", "しらす", "明太", "サーモン", "鮭", "牡蠣", "かき", "蟹", "カニ"]
    ]
  },
  curry_rice: {
    any: ["カレー"],
    none: ["カレーうどん", "カレーそば", "カレーパスタ", "カレーパン", "カレートースト", "カレーラーメン"]
  },
  salted_salmon: {
    allOfAny: [["鮭", "サケ", "しゃけ"], ["塩焼", "焼き鮭", "焼鮭"]]
  },
  bibimbap: { any: ["ビビンバ", "ビビンパ"] },
  kimchi_jjigae: { any: ["キムチチゲ", "キムチ鍋"] },
  hiyayakko: { any: ["冷奴", "冷ややっこ", "ひややっこ"] },
  cold_soba: { any: ["ざるそば", "ざる蕎麦", "もりそば", "もり蕎麦", "冷たいそば", "冷たい蕎麦", "冷やしそば", "冷やし蕎麦", "冷製そば", "冷製蕎麦"] },
  egg_sandwich: { allOfAny: [["卵", "たまご", "玉子"], ["サンド", "サンドイッチ"]] },
  hamburger: { any: ["ハンバーグ"] },
  mapo_tofu: { any: ["麻婆豆腐", "マーボー豆腐", "マーボ豆腐"] },
  fried_rice: { any: ["チャーハン", "炒飯"] },
  kaisendon: { any: ["海鮮丼", "刺身丼", "ネギトロ丼", "まぐろ丼", "マグロ丼", "サーモン丼"] },
  green_salad: { allOfAny: [["サラダ"], ["野菜", "レタス", "キャベツ", "トマト", "きゅうり", "ブロッコリー"]] },
  caprese: { any: ["カプレーゼ"] },
  gratin: { any: ["グラタン"] },
  tonkatsu: { any: ["とんかつ", "トンカツ", "豚カツ"] },
  sanma_shioyaki: { allOfAny: [["さんま", "サンマ", "秋刀魚"], ["塩焼", "焼き"]] },
  niku_udon: { allOfAny: [["うどん"], ["肉", "牛すじ", "牛肉", "豚肉", "鶏肉"]] },
  kimbap: { any: ["キンパ"] },
  pizza_toast: { any: ["ピザトースト"] },
  minestrone: { any: ["ミネストローネ"] },
  tuna_mayo_onigiri: { allOfAny: [["ツナマヨ"], ["おにぎり", "おむすび"]] },
  nikujaga: { any: ["肉じゃが"] },
  french_toast: { any: ["フレンチトースト"] },
  blt_sandwich: { any: ["bltサンド", "bltサンドイッチ", "blt"] },
  chawanmushi: { any: ["茶碗蒸し", "ちゃわん蒸し"] },
  yudofu: { any: ["湯豆腐"] },
  hiyashi_chuka: { any: ["冷やし中華"] },
  cold_pasta: {
    allOfAny: [["パスタ", "スパゲッティ", "スパゲティ"], ["冷製", "冷たい", "冷やし"]]
  },
  zosui: { any: ["雑炊"] },
  saba_miso: {
    allOfAny: [["サバ", "さば", "鯖"], ["味噌", "みそ"]],
    none: ["パスタ", "スパゲッティ", "スパゲティ", "うどん", "ラーメン"]
  },
  vegetable_stir_fry: { any: ["野菜炒め"] },
  tonjiru: { any: ["豚汁"] },
  chicken_karaage: { any: ["鶏の唐揚げ", "鶏唐揚げ", "から揚げ", "唐揚げ", "からあげ"] },
  napolitan: { any: ["ナポリタン"] },
  chinjao_rosu: { any: ["チンジャオロース", "青椒肉絲"] },
  happosai: { any: ["八宝菜"] },
  buri_daikon: { allOfAny: [["ぶり", "ブリ", "鰤"], ["大根"]] },
  dashimaki_tamago: { any: ["だし巻き卵", "だし巻き玉子", "出汁巻き卵", "出汁巻き玉子"] },
  nigiri_sushi: { any: ["にぎり寿司", "握り寿司", "にぎり鮨", "握り鮨"] },
  yakiniku: { any: ["焼肉", "焼き肉"] },
  yaki_gyoza: { any: ["焼き餃子", "焼餃子", "焼きギョーザ"] },
  taco_rice: { any: ["タコライス"] },
  cold_pork_shabu: { allOfAny: [["冷しゃぶ", "冷やししゃぶ"], ["豚", "ポーク"]] },
  chilled_somen: { any: ["冷やしそうめん", "冷しそうめん", "冷製そうめん", "冷たいそうめん"] }
};

function normalizeSwipeMatchText(value) {
  return String(value || "").normalize("NFKC").toLowerCase().replace(/\s+/g, "");
}

function swipeTextIncludesAny(text, keywords) {
  return keywords.some((keyword) => text.includes(normalizeSwipeMatchText(keyword)));
}

function getActiveSwipeDish(swipeSession) {
  const likedDishes = swipeSession?.profile?.likedDishes || [];
  return likedDishes.find((dish) => dish.dish_id === activeSwipeDishId) || null;
}

function recipeMatchesSwipeDish(recipe, dish) {
  if (!dish) return false;

  const title = normalizeSwipeMatchText(recipe.title);
  const rule = swipeDishMatchRules[dish.dish_id];
  if (!rule) return title.includes(normalizeSwipeMatchText(dish.dish_name));
  if (rule.any && !swipeTextIncludesAny(title, rule.any)) return false;
  if (rule.allOfAny && !rule.allOfAny.every((group) => swipeTextIncludesAny(title, group))) return false;
  if (rule.none && swipeTextIncludesAny(title, rule.none)) return false;
  return true;
}

function selectFocusedSwipeRecommendations(scoredRecipes, omittedRecipeIds = new Set()) {
  const pool = scoredRecipes
    .filter((recipe) => !omittedRecipeIds.has(recipe.videoId))
    .slice(0, swipeRecommendationRandomPoolSize);
  const selected = [];

  while (pool.length > 0 && selected.length < 3) {
    const index = Math.floor(Math.random() * pool.length);
    selected.push(pool.splice(index, 1)[0]);
  }

  return selected;
}

function getSwipeRecommendedRecipes(allRecipes, conditions, swipeSession, omittedRecipeIds = new Set()) {
  const profile = swipeSession?.profile || {};
  const swipeConditions = {
    ...conditions,
    time: "",
    dishType: "",
    mainIngredient: ""
  };
  const candidateRecipes = allRecipes.filter((recipe) => matchesSwipeOptions(recipe, swipeConditions));
  const activeDish = getActiveSwipeDish(swipeSession);
  const focusedCandidates = activeDish
    ? allRecipes.filter((recipe) => (
        !excludedRecipeIds.has(recipe.videoId) &&
        !omittedRecipeIds.has(recipe.videoId) &&
        recipeMatchesSwipeDish(recipe, activeDish)
      ))
    : [];
  const scoredRecipes = candidateRecipes
    .map((recipe) => scoreRecipeForSwipe(recipe, swipeConditions, profile))
    .sort((a, b) => b.score - a.score);
  const focusedScoredRecipes = focusedCandidates
    .map((recipe) => scoreRecipeForSwipe(recipe, swipeConditions, profile))
    .sort((a, b) => b.score - a.score);

  if (activeDish) {
    return selectFocusedSwipeRecommendations(focusedScoredRecipes, omittedRecipeIds);
  }

  return selectDiverseSwipeRecommendations(scoredRecipes, omittedRecipeIds);
}

function renderSwipeInsight(swipeSession) {
  if (!swipeInsightPanel || !swipeLikedDishes) return;

  const likedDishes = swipeSession?.profile?.likedDishes || [];
  swipeInsightPanel.hidden = likedDishes.length === 0;
  swipeLikedDishes.innerHTML = "";

  likedDishes.slice(0, 10).forEach((dish) => {
    const chip = document.createElement("button");
    const isActive = dish.dish_id === activeSwipeDishId;
    const dishName = document.createElement("span");
    const actionLabel = document.createElement("span");
    chip.type = "button";
    chip.className = isActive ? "is-active" : "";
    chip.setAttribute("aria-pressed", String(isActive));
    chip.setAttribute("aria-label", `${dish.dish_name}のレシピを表示`);
    dishName.className = "swipe-liked-dish-name";
    dishName.textContent = dish.dish_name;
    actionLabel.className = "swipe-liked-dish-action";
    actionLabel.textContent = isActive ? "選択中・押すと解除" : "この料理で探す →";
    chip.append(dishName, actionLabel);
    chip.addEventListener("click", () => {
      activeSwipeDishId = activeSwipeDishId === dish.dish_id ? "" : dish.dish_id;
      updateRecommendations();
    });
    swipeLikedDishes.appendChild(chip);
  });
}

function buildRecommendationContextKey(conditions, swipeSession) {
  return JSON.stringify({
    conditions,
    swipeSessionId: swipeSession?.sessionId || swipeSession?.createdAt || "",
    activeSwipeDishId
  });
}

function setRecommendationRetryState({ hasResults, refreshed = false, exhausted = false }) {
  if (recommendationRefresh) recommendationRefresh.hidden = !hasResults;
  if (!retryRecommendationsButton) return;

  retryRecommendationsButton.hidden = !hasResults;
  retryRecommendationsButton.disabled = exhausted;
  retryRecommendationsButton.textContent = exhausted ? "ほかの候補はありません" : "別の3件を見る";

  if (!recommendationRetryStatus) return;
  recommendationRetryStatus.hidden = !refreshed && !exhausted;
  recommendationRetryStatus.textContent = exhausted
    ? "現在の条件で表示できる別の候補をすべて確認しました。"
    : "同じ条件で、別の3件を表示しました。";
}

function updateRecommendations({ requestAlternatives = false } = {}) {
  const conditions = readConditions();
  const swipeSession = readSwipeSession();
  const nextContextKey = buildRecommendationContextKey(conditions, swipeSession);
  if (nextContextKey !== recommendationContextKey) {
    recommendationContextKey = nextContextKey;
    displayedRecipeIds = new Set();
    recommendationHistory = [];
    requestAlternatives = false;
  }

  const omittedRecipeIds = requestAlternatives ? displayedRecipeIds : new Set();
  const candidateRecipes = recipes.filter((recipe) => matchesHardOptions(recipe, conditions));
  const recommendedRecipes = swipeSession
    ? getSwipeRecommendedRecipes(recipes, conditions, swipeSession, omittedRecipeIds)
    : hasActiveConditions(conditions)
      ? (() => {
          const scoredRecipes = candidateRecipes
            .map((recipe) => scoreRecipe(recipe, conditions))
            .sort((a, b) => b.score - a.score);
          return requestAlternatives
            ? selectDiverseSwipeRecommendations(scoredRecipes, omittedRecipeIds)
            : scoredRecipes;
        })()
      : getRandomRecommendations(
          candidateRecipes.filter((recipe) => !omittedRecipeIds.has(recipe.videoId))
        );

  if (requestAlternatives && recommendedRecipes.length < 3) {
    setRecommendationRetryState({ hasResults: true, exhausted: true });
    return false;
  }

  renderSelectedIngredients(conditions);
  renderSummary(conditions, swipeSession);
  renderSwipeInsight(swipeSession);
  const activeDish = getActiveSwipeDish(swipeSession);
  const emptyMessage = activeDish
    ? `「${activeDish.dish_name}」に一致するレシピ動画は、現在のDBに登録されていません。`
    : undefined;
  renderCards(recommendedRecipes, emptyMessage);
  const displayedRecipes = recommendedRecipes.slice(0, 3);
  displayedRecipes.forEach((recipe) => displayedRecipeIds.add(recipe.videoId));
  if (displayedRecipes.length > 0) recommendationHistory.push(displayedRecipes);
  setRecommendationRetryState({
    hasResults: recommendedRecipes.length > 0,
    refreshed: requestAlternatives
  });
  renderResearchFeedback(swipeSession);

  if (brandHomeLink) brandHomeLink.href = "index.html";

  return recommendedRecipes.length > 0;
}

if (retryRecommendationsButton) {
  retryRecommendationsButton.addEventListener("click", () => {
    const updated = updateRecommendations({ requestAlternatives: true });
    if (updated && recommendations) {
      recommendations.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

if (form) {
  applyConditionsToForm(readInitialFormConditions());
  window.addEventListener("pageshow", () => {
    applyConditionsToForm(readConditionsFromUrl());
    updateRecommendations();
  });
  form.addEventListener("change", (event) => {
    if (requiredConditionGroups.includes(event.target.name)) {
      setRequiredGroupState(event.target.name, false);
    }
    updateRecommendations();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    attemptGoToResults();
  });
}

if (searchButton) {
  searchButton.addEventListener("click", (event) => {
    event.preventDefault();
    attemptGoToResults();
  });
}

if (researchFeedbackForm) {
  researchFeedbackForm.addEventListener("change", (event) => {
    if (event.target.matches('input[name="swipeDecisionFactors"]')) {
      updateSwipeDecisionFactorState();
    }
  });
  researchFeedbackForm.addEventListener("input", (event) => {
    if (!event.target.matches(".research-other-input")) return;
    event.target.setCustomValidity("");
    const otherChoice = event.target.closest(".research-other-option")
      ?.querySelector('input[value="__other_option__"]');
    if (event.target.value.trim() && otherChoice && !otherChoice.disabled) {
      otherChoice.checked = true;
      updateSwipeDecisionFactorState();
    }
  });
  researchFeedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateResearchFeedback()) return;

    const values = buildResearchFormValues();
    if (!values) {
      showResearchSaveNote("回答データを読み込めませんでした。もう一度スワイプしてからお試しください。");
      return;
    }

    if (!submitResearchGoogleForm(values)) {
      showResearchSaveNote("送信先を読み込めませんでした。時間をおいてもう一度お試しください。");
      return;
    }

    researchFeedbackForm.querySelectorAll("input, select, textarea, button").forEach((control) => {
      control.disabled = true;
    });
    if (researchSubmitButton) researchSubmitButton.textContent = "送信中...";
    showResearchSaveNote("アンケートを送信しています。");
  });
}

if (researchSubmitFrame) {
  researchSubmitFrame.addEventListener("load", () => {
    if (!researchSubmissionPending) return;
    researchSubmissionPending = false;
    if (researchSubmitButton) researchSubmitButton.textContent = "送信しました";
    showResearchSaveNote("ご回答ありがとうございました。アンケートを送信しました。");
  });
}

if (floatingBackButton) {
  floatingBackButton.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}

if (ingredientDialog) {
  ingredientDialog.addEventListener("change", (event) => {
    if (!event.target.matches('input[type="checkbox"]')) return;

    const toggleGroup = event.target.dataset.categoryToggle;
    if (toggleGroup) {
      getCategoryItems(toggleGroup).forEach((input) => {
        input.checked = event.target.checked;
      });
      event.target.indeterminate = false;
    }

    syncAllCategoryToggles();
  });

  ingredientDialog.addEventListener("click", (event) => {
    if (event.target === ingredientDialog) closeIngredientDialog();
  });
}

if (openIngredientSelector) openIngredientSelector.addEventListener("click", openIngredientDialog);
if (closeIngredientSelector) closeIngredientSelector.addEventListener("click", closeIngredientDialog);
if (backIngredientSelector) backIngredientSelector.addEventListener("click", closeIngredientDialog);
if (confirmIngredientSelector) {
  confirmIngredientSelector.addEventListener("click", () => {
    updateRecommendations();
    closeIngredientDialog();
  });
}
if (clearIngredientSelector && ingredientDialog) {
  clearIngredientSelector.addEventListener("click", () => {
    ingredientDialog.querySelectorAll('input[type="checkbox"]').forEach((input) => {
      input.checked = false;
      input.indeterminate = false;
    });
    updateRecommendations();
  });
}
if (closeVideoDialog) closeVideoDialog.addEventListener("click", closeVideoDialogModal);
if (videoDialog) {
  videoDialog.addEventListener("click", (event) => {
    if (event.target === videoDialog) closeVideoDialogModal();
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (videoDialog && !videoDialog.hidden) {
    closeVideoDialogModal();
  } else if (ingredientDialog && !ingredientDialog.hidden) {
    closeIngredientDialog();
  }
});
syncAllCategoryToggles();
updateRecommendations();
