"use strict";

const TITLES = window.MCU_TITLES || [];
const IMAGES = window.MCU_IMAGES || {};
let PREWATCH = {};
let RECAPS = {};
let EASTER_EGGS = {};
let STORY = [];
let TITLE_TEXT = {};

const STORAGE_KEY_WATCHED = "multiverse-watched";
const STORAGE_KEY_LANGUAGE = "multiverse-language";

const LANG_EN = "en";
const LANG_MY = "my";

const CONTENT_SCRIPTS = {
  [LANG_EN]: [
    "data/prewatch.js",
    "data/recaps-infinity.js",
    "data/recaps-multiverse.js",
    "data/recaps-tv.js",
    "data/eastereggs-infinity.js",
    "data/eastereggs-multiverse.js",
    "data/eastereggs-tv.js",
    "data/story.js",
  ],
  [LANG_MY]: [
    "data/my/titles.js",
    "data/my/prewatch.js",
    "data/my/recaps-infinity.js",
    "data/my/recaps-multiverse.js",
    "data/my/recaps-tv.js",
    "data/my/eastereggs-infinity.js",
    "data/my/eastereggs-multiverse.js",
    "data/my/eastereggs-tv.js",
    "data/my/story.js",
  ],
};

const STRINGS = {
  [LANG_EN]: {
    documentTitle: "Multiverse · MCU watch tracker",
    eyebrow: "MCU watch tracker",
    about: "About",
    language: "Language",
    views: "Views",
    filterTitles: "Filter titles",
    searchTitles: "Search titles",
    clearSearch: "Clear search",
    progressLabel: "Watched",
    close: "Close",
    back: "Back",
    aboutTitle: "About Multiverse",
    fanProject: "Unofficial fan project. Not affiliated with or endorsed by Marvel or Disney.",
    analyticsNotice: "This website counts visits with Cloudflare Web Analytics. It uses no cookies.",
    tabWatch: "Watch",
    tabTimeline: "Timeline",
    tabStory: "Story",
    filterAll: "All",
    filterFilms: "Films",
    filterSeries: "Series",
    filterUnwatched: "Unwatched",
    alsoInPhase: "Also in this phase",
    titlesFailed: "Couldn't load the title list (data/titles.js).",
    allCaughtUp: "You're all caught up.",
    nothingHere: "Nothing here.",
    timelineIntro: "Every title in story order, by the year it's set in.",
    otherUniverse: "Other universe",
    outsideTime: "Outside time",
    storyComingSoon: "The story is coming soon.",
    storyIntro: "The whole MCU as one story. Chapters you haven't fully watched stay blurred.",
    threads: "Threads",
    chapterTitles: "Titles in this chapter",
    reveal: "Reveal",
    markAsWatched: "Mark as watched",
    watched: "Watched",
    hookComingSoon: "Spoiler-free intro coming soon.",
    released: "Released",
    premiered: "Premiered",
    runtime: "Runtime",
    type: "Type",
    phase: "Phase",
    inWorld: "In-world",
    prewatch: "What to know before watching",
    watchFirst: "Watch first",
    spoilersComingSoon: "Recap, post-credits and easter eggs: coming soon.",
    spoilersAhead: "Spoilers ahead",
    spoilersLockText: "The recap, post-credits scenes and easter eggs unlock once you mark this as watched.",
    revealAnyway: "Reveal anyway",
    sources: "Sources",
    recap: "Recap",
    postCredits: "Post-credits",
    easterEggs: "Easter eggs",
    comingSoon: "Coming soon.",
    noPostCredits: "No post-credits scenes.",
    disputed: "Disputed",
    noneListed: "None listed yet.",
    scrollToFly: "Scroll to fly",
    toBeContinued: "To be continued",
    avengersReturn: "The Avengers will return",
    previousTitle: "Previous",
    nextTitle: "Next",
    types: { Film: "Film", Series: "Series", Special: "Special", Short: "Short" },
    labels: { "One-Shot": "One-Shot", Netflix: "Netflix" },
    sagas: { "Infinity Saga": "Infinity Saga", "Multiverse Saga": "Multiverse Saga" },
    universes: { "Alternate universe": "Alternate universe" },
    inWorldYears: { Multiverse: "Multiverse", "Outside time": "Outside time", "1260 BC–1896": "1260 BC–1896" },
    eggKinds: {
      "Behind the scenes": "Behind the scenes",
      Callback: "Callback",
      Cameo: "Cameo",
      Comics: "Comics",
      Foreshadowing: "Foreshadowing",
    },
  },
  [LANG_MY]: {
    documentTitle: "Multiverse · MCU ကြည့်ပြီးသား မှတ်တမ်း",
    eyebrow: "MCU ကြည့်ပြီးသား မှတ်တမ်း",
    about: "အကြောင်း",
    language: "ဘာသာစကား",
    views: "ကြည့်ပုံ",
    filterTitles: "ဇာတ်ကားနဲ့ ဇာတ်လမ်းတွဲတွေကို ရွေးပြမယ်",
    searchTitles: "ဇာတ်ကားနဲ့ ဇာတ်လမ်းတွဲ ရှာမယ်",
    clearSearch: "ရှာထားတာကို ဖျက်မယ်",
    progressLabel: "ကြည့်ပြီးပြီ",
    close: "ပိတ်မယ်",
    back: "နောက်ပြန်သွားမယ်",
    aboutTitle: "Multiverse အကြောင်း",
    fanProject: "ပရိသတ်တစ်ယောက် လုပ်ထားတာဖြစ်ပြီး တရားဝင် မဟုတ်ပါဘူး။ Marvel ဒါမှမဟုတ် Disney နဲ့ မသက်ဆိုင်သလို သူတို့ရဲ့ ထောက်ခံချက်လည်း မရှိပါဘူး။",
    analyticsNotice: "ဒီဝက်ဘ်ဆိုက်က လာကြည့်တဲ့ အကြိမ်ရေကို Cloudflare Web Analytics နဲ့ ရေတွက်ပါတယ်။ ကွတ်ကီး မသုံးပါဘူး။",
    tmdbNotice: "ဒီဝက်ဘ်ဆိုက်က TMDB နဲ့ TMDB API တွေကို သုံးထားပေမဲ့ TMDB က ထောက်ခံထားတာ၊ အသိအမှတ်ပြုထားတာ ဒါမှမဟုတ် ခွင့်ပြုထားတာ မဟုတ်ပါဘူး။",
    tabWatch: "ကြည့်မယ်",
    tabTimeline: "အချိန်မျဉ်း",
    tabStory: "ဇာတ်လမ်း",
    filterAll: "အားလုံး",
    filterFilms: "ဇာတ်ကား",
    filterSeries: "ဇာတ်လမ်းတွဲ",
    filterUnwatched: "မကြည့်ရသေးတာ",
    alsoInPhase: "ဒီ Phase ထဲက တခြားဟာတွေ",
    titlesFailed: "ဇာတ်ကားစာရင်း (data/titles.js) ကို ဖွင့်လို့ မရပါဘူး။",
    allCaughtUp: "အကုန် ကြည့်ပြီးသွားပြီ။",
    nothingHere: "ဒီမှာ ဘာမှ မရှိပါဘူး။",
    timelineIntro: "ဇာတ်ကားနဲ့ ဇာတ်လမ်းတွဲ အားလုံးကို ဇာတ်လမ်းထဲက ခုနှစ်အလိုက် စီထားပါတယ်။",
    otherUniverse: "တခြား စကြဝဠာ",
    outsideTime: "အချိန်ရဲ့ အပြင်ဘက်",
    storyComingSoon: "ဇာတ်လမ်းကို မကြာခင် ထည့်ပေးပါမယ်။",
    storyIntro: "MCU တစ်ခုလုံးကို ဇာတ်လမ်းတစ်ပုဒ်တည်းအဖြစ် ပြောပြထားပါတယ်။ အကုန် မကြည့်ရသေးတဲ့ အခန်းတွေကို ဝါးထားပါတယ်။",
    threads: "ဇာတ်ကြောင်းတွေ",
    chapterTitles: "ဒီအခန်းထဲက ဇာတ်ကားနဲ့ ဇာတ်လမ်းတွဲတွေ",
    reveal: "ဖွင့်ကြည့်မယ်",
    markAsWatched: "ကြည့်ပြီးကြောင်း မှတ်မယ်",
    watched: "ကြည့်ပြီးပြီ",
    hookComingSoon: "Spoiler မပါတဲ့ မိတ်ဆက်ကို မကြာခင် ထည့်ပေးပါမယ်။",
    released: "ထွက်ရက်",
    premiered: "စပြသတဲ့ရက်",
    runtime: "ကြာချိန်",
    type: "အမျိုးအစား",
    phase: "Phase",
    inWorld: "ဇာတ်လမ်းထဲက ခုနှစ်",
    prewatch: "မကြည့်ခင် သိထားသင့်တာတွေ",
    watchFirst: "အရင်ကြည့်ထားသင့်တာ",
    spoilersComingSoon: "ဇာတ်လမ်းအကျဉ်း၊ post-credits ဇာတ်ကွက်တွေနဲ့ easter egg တွေကို မကြာခင် ထည့်ပေးပါမယ်။",
    spoilersAhead: "Spoiler တွေ ပါတယ်နော်",
    spoilersLockText: "ကြည့်ပြီးကြောင်း မှတ်လိုက်ရင် ဇာတ်လမ်းအကျဉ်း၊ post-credits ဇာတ်ကွက်တွေနဲ့ easter egg တွေကို ဖတ်လို့ရပါပြီ။",
    revealAnyway: "ဖွင့်ကြည့်မယ်",
    sources: "ကိုးကား",
    recap: "ဇာတ်လမ်းအကျဉ်း",
    postCredits: "Post-credits ဇာတ်ကွက်",
    easterEggs: "Easter egg တွေ",
    comingSoon: "မကြာခင် ထည့်ပေးပါမယ်။",
    noPostCredits: "Post-credits ဇာတ်ကွက် မရှိပါဘူး။",
    disputed: "အငြင်းပွားဆဲ",
    noneListed: "ဘာမှ မထည့်ရသေးပါဘူး။",
    scrollToFly: "ဆွဲချပြီး ပျံသန်းမယ်",
    toBeContinued: "ဆက်လာဦးမယ်",
    avengersReturn: "အဗင်ဂျားစ် ပြန်လာမယ်",
    previousTitle: "အရှေ့က",
    nextTitle: "နောက်တစ်ခု",
    types: { Film: "ဇာတ်ကား", Series: "ဇာတ်လမ်းတွဲ", Special: "အထူးအစီအစဉ်", Short: "ရုပ်ရှင်တို" },
    labels: { "One-Shot": "One-Shot", Netflix: "Netflix" },
    sagas: { "Infinity Saga": "Infinity Saga", "Multiverse Saga": "Multiverse Saga" },
    universes: { "Alternate universe": "အခြား စကြဝဠာ", "Earth-828": "ကမ္ဘာ-၈၂၈" },
    inWorldYears: { Multiverse: "မာလ်တီဗာ့စ်", "Outside time": "အချိန်ရဲ့ အပြင်ဘက်", "1260 BC–1896": "ဘီစီ ၁၂၆၀–၁၈၉၆" },
    eggKinds: {
      "Behind the scenes": "ရိုက်ကွင်း နောက်ကွယ်",
      Callback: "ပြန်ညွှန်း",
      Cameo: "ကင်မီယို",
      Comics: "ရုပ်ပြ",
      Foreshadowing: "ကြိုတင် အရိပ်ပြ",
    },
  },
};

const language = loadLanguage();
// Chrome has no Myanmar locale, so the digits are asked for by name.
const numberFormat = new Intl.NumberFormat(LANG_EN, { useGrouping: false, numberingSystem: language === LANG_MY ? "mymr" : "latn" });

const TAB_WATCH = "watch";
const TAB_TIMELINE = "timeline";
const TAB_STORY = "story";
const TABS = [
  { id: TAB_WATCH, labelKey: "tabWatch" },
  { id: TAB_TIMELINE, labelKey: "tabTimeline" },
  { id: TAB_STORY, labelKey: "tabStory" },
];

const TYPE_FILM = "Film";
const TYPE_SERIES = "Series";

const FILTER_ALL = "All";
const FILTER_FILMS = "Films";
const FILTER_SERIES = "Series";
const FILTER_UNWATCHED = "Unwatched";
const FILTERS = [
  { id: FILTER_ALL, labelKey: "filterAll" },
  { id: FILTER_FILMS, labelKey: "filterFilms" },
  { id: FILTER_SERIES, labelKey: "filterSeries" },
  { id: FILTER_UNWATCHED, labelKey: "filterUnwatched" },
];

const IN_WORLD_MULTIVERSE = "Multiverse";
const IN_WORLD_OUTSIDE_TIME = "Outside time";
const TAG_OTHER_UNIVERSE = "otherUniverse";
const TAG_OUTSIDE_TIME = "outsideTime";
// A gap this large between neighbouring years gets a jump marker.
const JUMP_MIN_YEARS = 5;
// A year this far behind the main line means the title is set in another universe.

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/";
const POSTER_SIZE = "w342";
const BACKDROP_SIZE = "w1280";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_MY = ["ဇန်နဝါရီ", "ဖေဖော်ဝါရီ", "မတ်", "ဧပြီ", "မေ", "ဇွန်", "ဇူလိုင်", "ဩဂုတ်", "စက်တင်ဘာ", "အောက်တိုဘာ", "နိုဝင်ဘာ", "ဒီဇင်ဘာ"];

const SVG_NS = "http://www.w3.org/2000/svg";
const ICON_CHECK = "M5 12.5l4.5 4.5L19 7.5";
const ICON_CLOSE = "M6 6l12 12M18 6L6 18";
const ICON_BACK = "M15 5l-7 7 7 7";
const ICON_NEXT = "M9 5l7 7-7 7";
const ICON_DOWN = "M6 9l6 6 6-6";
const ICON_FILTER = "M4 7h16M7 12h10M10 17h4";

const titlesById = new Map(TITLES.map(title => [title.id, title]));
const titleSearchKeys = new Map(TITLES.map(title => [title.id, searchKey(title.title)]));
const watched = loadWatched();
const watchSections = buildWatchSections();
const revealedChapters = new Set();

let activeTab = TAB_WATCH;
let activeFilter = FILTER_ALL;
let sectionCounters = [];
let chapterViews = [];
let detailTitleId = null;
let detailRevealed = false;
let detailSpoilersEl = null;

const mastheadEl = document.getElementById("masthead");
const progressCountEl = document.getElementById("progress-count");
const progressPercentEl = document.getElementById("progress-percent");
const progressBarEl = document.getElementById("progress-bar");
const progressFillEl = document.getElementById("progress-fill");
const tabsEl = document.getElementById("tabs");
const filtersEl = document.getElementById("filters");
const detailEl = document.getElementById("detail");
const aboutEl = document.getElementById("about");
const searchEl = document.getElementById("search");
const searchInputEl = document.getElementById("search-input");
const searchClearEl = document.getElementById("search-clear");
const searchResultsEl = document.getElementById("search-results");
const panels = {
  [TAB_WATCH]: document.getElementById("panel-watch"),
  [TAB_TIMELINE]: document.getElementById("panel-timeline"),
  [TAB_STORY]: document.getElementById("panel-story"),
};

function loadWatched() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY_WATCHED) || "[]");
    return new Set(Array.isArray(stored) ? stored : []);
  } catch (error) {
    return new Set();
  }
}

function saveWatched() {
  localStorage.setItem(STORAGE_KEY_WATCHED, JSON.stringify([...watched]));
}

function loadLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY_LANGUAGE);
  if (saved === LANG_EN || saved === LANG_MY) return saved;
  const browserLanguages = navigator.languages || [];
  return browserLanguages.some(code => code.toLowerCase().startsWith(LANG_MY)) ? LANG_MY : LANG_EN;
}

function selectLanguage(code) {
  if (code === language) return;
  localStorage.setItem(STORAGE_KEY_LANGUAGE, code);
  location.reload();
}

function t(key) {
  return STRINGS[language][key];
}

// Values from the data files (types, sagas, egg kinds); a value missing from the list is shown as it is.
function dataText(group, value) {
  return STRINGS[language][group][value] || value;
}

function formatNumber(number) {
  return numberFormat.format(number);
}

function formatYear(year) {
  return typeof year === "number" ? formatNumber(year) : dataText("inWorldYears", year);
}

function watchedCountText(count, total) {
  if (language === LANG_MY) return `${formatNumber(total)} ခုထဲက ${formatNumber(count)} ခု ကြည့်ပြီးပြီ`;
  return `${count} of ${total} watched`;
}

function phaseLabel(phase) {
  if (language === LANG_MY) return `Phase ${formatNumber(phase)}`;
  return `Phase ${phase}`;
}

function yearsLaterText(years) {
  if (language === LANG_MY) return `${formatNumber(years)} နှစ်အကြာ`;
  return `${years} years later`;
}

function setInText(year) {
  if (language === LANG_MY) return `${formatNumber(year)} ခုနှစ်မှာ ဖြစ်တယ်`;
  return `Set in ${year}`;
}

function chapterLockText(unwatched) {
  if (language === LANG_MY) return `မကြည့်ရသေးတာ ${formatNumber(unwatched)} ခုရဲ့ spoiler တွေ ပါတယ်`;
  return `Contains spoilers for ${unwatched} unwatched ${unwatched === 1 ? "title" : "titles"}`;
}

function titleCountText(count) {
  if (language === LANG_MY) return `${formatNumber(count)} ခု`;
  return `${count} ${count === 1 ? "title" : "titles"}`;
}

function noMatchesText(query) {
  if (language === LANG_MY) return `“${query}” နဲ့ ကိုက်တာ မရှိပါဘူး။`;
  return `No titles match “${query}”.`;
}

function posterAlt(title) {
  if (language === LANG_MY) return `${title.title} ပိုစတာ`;
  return `${title.title} poster`;
}

function watchedToggleLabel(title) {
  return `${t("watched")}: ${title.title}`;
}

// Myanmar notes come only from data/my/titles.js, so English never shows in Myanmar mode.
function inWorldNote(title) {
  if (language === LANG_EN) return title.inWorldNote;
  const text = TITLE_TEXT[title.id];
  return text ? text.inWorldNote : undefined;
}

// Netflix and One-Shot titles have no phase, so they join the phase that was running when they came out.
function buildWatchSections() {
  const sections = [];
  let current = null;
  let currentPhase = null;
  for (const title of TITLES) {
    if (title.phase !== null) currentPhase = title.phase;
    if (current === null || current.phase !== currentPhase) {
      current = { saga: title.saga, phase: currentPhase, titles: [] };
      sections.push(current);
    }
    current.titles.push(title);
  }
  return sections;
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = language === LANG_MY ? keepSyllables(text) : text;
  return element;
}

// Browsers break unfamiliar Myanmar words in the middle of a syllable. A word joiner before each final consonant stops that.
function keepSyllables(text) {
  return text.replace(/(?<=[\u1000-\u109F])(?<!\u1039)(?=[\u1000-\u1021]\u1037?\u103A)/g, "\u2060");
}

function createIcon(pathData) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", "icon");
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", pathData);
  svg.append(path);
  return svg;
}

function tmdbImageUrl(size, path) {
  return `${TMDB_IMAGE_BASE}${size}${path}`;
}

function createPoster(title) {
  const frame = createElement("span", "poster");
  const fallback = createElement("span", "poster-fallback", title.title);
  fallback.setAttribute("aria-hidden", "true");
  frame.append(fallback);

  const images = IMAGES[title.id];
  if (images && images.poster) {
    const img = document.createElement("img");
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 342;
    img.height = 513;
    img.alt = posterAlt(title);
    img.addEventListener("load", () => { fallback.hidden = true; });
    img.addEventListener("error", () => { img.hidden = true; });
    img.src = tmdbImageUrl(POSTER_SIZE, images.poster);
    frame.append(img);
  }
  return frame;
}

function createWatchToggle(title, className) {
  const button = createElement("button", `watch-toggle ${className}`);
  button.type = "button";
  button.dataset.id = title.id;
  button.setAttribute("aria-pressed", String(watched.has(title.id)));
  button.setAttribute("aria-label", watchedToggleLabel(title));
  button.append(createIcon(ICON_CHECK));
  button.addEventListener("click", () => setWatched(title.id, !watched.has(title.id)));
  return button;
}

function createMeta(title) {
  const meta = createElement("span", "meta");
  meta.append(createElement("span", "meta-year", formatNumber(title.year)));
  meta.append(createElement("span", "badge", dataText("types", title.type)));
  if (title.label) meta.append(createElement("span", "badge badge-label", dataText("labels", title.label)));
  return meta;
}

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (language === LANG_MY) return `${formatNumber(year)} ${MONTHS_MY[month - 1]} ${formatNumber(day)}`;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

function formatRuntime(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (language === LANG_MY) {
    if (minutes < 60) return `${formatNumber(minutes)} မိနစ်`;
    return rest === 0 ? `${formatNumber(hours)} နာရီ` : `${formatNumber(hours)} နာရီ ${formatNumber(rest)} မိနစ်`;
  }
  if (minutes < 60) return `${minutes} min`;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`;
}

function phaseText(title) {
  return title.phase === null ? dataText("labels", title.label) : phaseLabel(title.phase);
}

function setWatched(id, isWatched) {
  if (isWatched) watched.add(id);
  else watched.delete(id);
  saveWatched();

  for (const node of document.querySelectorAll(`[data-id="${id}"]`)) {
    node.classList.toggle("is-watched", isWatched);
    if (node.hasAttribute("aria-pressed")) node.setAttribute("aria-pressed", String(isWatched));
  }

  renderProgress();
  updateSectionCounters();
  updateChapterLocks();
  if (activeFilter === FILTER_UNWATCHED) rerenderWatchKeepingFocus(id);
  if (detailTitleId === id) renderDetailSpoilers();
}

function renderProgress() {
  const count = TITLES.filter(title => watched.has(title.id)).length;
  const total = TITLES.length;
  const percent = total === 0 ? 0 : Math.round((count / total) * 100);
  progressCountEl.textContent = watchedCountText(count, total);
  progressPercentEl.textContent = `${formatNumber(percent)}%`;
  progressFillEl.style.transform = `scaleX(${total === 0 ? 0 : count / total})`;
  progressBarEl.setAttribute("aria-valuemax", String(total));
  progressBarEl.setAttribute("aria-valuenow", String(count));
  progressBarEl.setAttribute("aria-valuetext", watchedCountText(count, total));
}

function renderTabs() {
  for (const tab of TABS) {
    const button = createElement("button", "tab", t(tab.labelKey));
    button.type = "button";
    button.id = `tab-${tab.id}`;
    button.dataset.tab = tab.id;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", `panel-${tab.id}`);
    button.addEventListener("click", () => selectTab(tab.id, false));
    button.addEventListener("keydown", onTabKeydown);
    tabsEl.append(button);
  }
}

function selectTab(tabId, moveFocus) {
  activeTab = tabId;
  for (const button of tabsEl.children) {
    const isSelected = button.dataset.tab === tabId;
    button.setAttribute("aria-selected", String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;
    if (isSelected && moveFocus) button.focus();
  }
  for (const tab of TABS) panels[tab.id].hidden = tab.id !== tabId;
  filtersEl.hidden = tabId !== TAB_WATCH;

  const mastheadBottom = mastheadEl.offsetHeight;
  if (window.scrollY > mastheadBottom) window.scrollTo(0, mastheadBottom);
  // The page's scrollbar can only be styled on the root element, and Safari doesn't update a :has() rule there when the
  // tab changes, so the watch view is marked on the root with a class instead.
  document.documentElement.classList.toggle("is-watch-view", tabId === TAB_WATCH);
  if (tabId === TAB_WATCH) rebuildForWidth();
}

function onTabKeydown(event) {
  const index = TABS.findIndex(tab => tab.id === activeTab);
  let next = null;
  if (event.key === "ArrowRight") next = (index + 1) % TABS.length;
  else if (event.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = TABS.length - 1;
  if (next === null) return;
  event.preventDefault();
  selectTab(TABS[next].id, true);
}

function renderFilters() {
  for (const filter of FILTERS) {
    const button = createElement("button", "chip", t(filter.labelKey));
    button.type = "button";
    button.dataset.filter = filter.id;
    button.setAttribute("aria-pressed", String(filter.id === activeFilter));
    button.addEventListener("click", () => {
      activeFilter = filter.id;
      for (const chip of filtersEl.children) {
        chip.setAttribute("aria-pressed", String(chip.dataset.filter === activeFilter));
      }
      renderWatch();
    });
    filtersEl.append(button);
  }
}

function isShownByFilter(title) {
  if (activeFilter === FILTER_FILMS) return title.type === TYPE_FILM;
  if (activeFilter === FILTER_SERIES) return title.type === TYPE_SERIES;
  if (activeFilter === FILTER_UNWATCHED) return !watched.has(title.id);
  return true;
}

// Films are always main; a series or special is main when a film follows straight on from it.
function isMainTitle(title) {
  return title.type === TYPE_FILM || title.main === true;
}

function renderWatchFlat() {
  const panel = panels[TAB_WATCH];
  panel.replaceChildren();
  sectionCounters = [];

  if (TITLES.length === 0) {
    panel.append(createElement("p", "empty", t("titlesFailed")));
    return;
  }

  let lastSaga = null;
  let shownCount = 0;
  for (const section of watchSections) {
    const shown = section.titles.filter(isShownByFilter);
    if (shown.length === 0) continue;

    if (section.saga !== lastSaga) {
      panel.append(createElement("h2", "saga-heading", dataText("sagas", section.saga)));
      lastSaga = section.saga;
    }

    const block = createElement("section", "phase-section");
    const header = createElement("header", "phase-header");
    header.append(createElement("h3", "phase-title", phaseLabel(section.phase)));
    const firstYear = formatNumber(section.titles[0].year);
    const lastYear = formatNumber(section.titles[section.titles.length - 1].year);
    header.append(createElement("p", "phase-years", firstYear === lastYear ? firstYear : `${firstYear}–${lastYear}`));
    const counter = createElement("p", "phase-count");
    header.append(counter);
    sectionCounters.push({ element: counter, titles: section.titles });

    block.append(header);

    const mainShown = shown.filter(isMainTitle);
    if (mainShown.length > 0) {
      const grid = createElement("ul", "grid");
      for (const title of mainShown) grid.append(createCard(title));
      block.append(grid);
    }

    const sideShown = shown.filter(title => !isMainTitle(title));
    if (sideShown.length > 0) {
      block.append(createElement("p", "side-heading", `${t("alsoInPhase")} · ${formatNumber(sideShown.length)}`));
      const row = createElement("ul", "side-row");
      row.setAttribute("aria-label", t("alsoInPhase"));
      for (const title of sideShown) row.append(createCard(title));
      block.append(row);
    }

    panel.append(block);
    shownCount += shown.length;
  }

  if (shownCount === 0) {
    panel.append(createElement("p", "empty", activeFilter === FILTER_UNWATCHED ? t("allCaughtUp") : t("nothingHere")));
  }
  updateSectionCounters();
}

// In the Unwatched filter a card disappears once watched; keep keyboard focus on the card that takes its place.
function rerenderWatchKeepingFocus(id) {
  const panel = panels[TAB_WATCH];
  const toggles = [...panel.querySelectorAll(".card-toggle")];
  const focusedIndex = toggles.findIndex(toggle => toggle === document.activeElement && toggle.dataset.id === id);
  renderWatch();
  if (focusedIndex === -1) return;
  const remaining = panel.querySelectorAll(".card-toggle");
  if (remaining.length > 0) remaining[Math.min(focusedIndex, remaining.length - 1)].focus();
}

function createCard(title) {
  const card = createElement("li", "card");
  card.dataset.id = title.id;
  card.classList.toggle("is-watched", watched.has(title.id));

  const open = createElement("button", "card-open");
  open.type = "button";
  open.addEventListener("click", () => openDetail(title.id));
  const body = createElement("span", "card-body");
  body.append(createElement("span", "card-title", title.title), createMeta(title));
  open.append(createPoster(title), body);

  card.append(open, createWatchToggle(title, "card-toggle"));
  return card;
}

function updateSectionCounters() {
  for (const counter of sectionCounters) {
    const count = counter.titles.filter(title => watched.has(title.id)).length;
    counter.element.textContent = watchedCountText(count, counter.titles.length);
    counter.element.classList.toggle("is-complete", count === counter.titles.length);
  }
}

// Watch: a real 3D scene. Scrolling moves the camera forward along the z axis, past a planet for each phase and every
// title in order. Under reduced motion the watch view stays the flat grid (renderWatchFlat).

// Depths are in CSS pixels along z. SCROLL_PER_Z is how many pixels of scroll move the camera one pixel forward.
const SCROLL_PER_Z = 0.55;
// The solar system stands this far down the path, and is gone by the time the camera is HERO_GONE_AT from it.
// The long approach lets it fade out slowly while Phase 1 and the distant sun fade in: a crossfade, not a cut.
const Z_HERO = 1500;
const HERO_GONE_AT = 400;
// It sits below the eye line, so the camera flies over the orbits and they slide down out of view as Phase 1 arrives.
const HERO_DROP = 300;
const Z_START = 3500;
const Z_PLANET_BEHIND_TITLE = 900;
const Z_AFTER_PHASE_TITLE = 1700;
const Z_MAIN_STEP = 650;
const Z_SIDE_STEP = 380;
// Phones show one card at a time, so each gets a longer stretch of scroll: about 600px per main title, 440px per side title.
const Z_MAIN_STEP_SINGLE_LANE = 1100;
const Z_SIDE_STEP_SINGLE_LANE = 800;
const Z_AFTER_PHASE = 700;
const Z_STAR_STEP = 220;
const SEEN_FROM_TITLE = 2600;
// Cards show up later than signs, so the next titles never crowd the phase name behind it.
const SEEN_FROM_CARD = 2200;
const SEEN_FROM_PLANET = 7000;
const SEEN_UNTIL = 40;
// Snap stops: never closer than this, and keep this much room between a card and the screen edge.
const BEST_VIEW_MIN = 260;
const BEST_VIEW_EDGE = 12;
const BEST_VIEW_STEP = 20;
const BEST_VIEW_MAX = 3000;

const Z_BEFORE_FINALE = 900;
const FINALE_VIEW = 300;
// The finale only fades in (the camera never passes it): fully there from this distance on.
const FINALE_SHOWN_FROM = 1800;

// The next Avengers film, as data/story.js gives it (sources: marvel.com/movies/avengers-secret-wars, Deadline's release schedule).
const NEXT_AVENGERS = { title: "Avengers: Secret Wars", released: "2027-12-17" };
const Z_TO_POST_CREDITS = 1800;
// A tap flies at this pace: a short hop takes FLIGHT_MIN_MS, a long one no more than FLIGHT_MAX_MS.
const FLIGHT_MIN_MS = 550;
const FLIGHT_MAX_MS = 1400;
const FLIGHT_MS_PER_PX = 0.45;

// Detail changes move the camera behind the modal, so closing it must not restore an older scroll position.
history.scrollRestoration = "manual";

// A fixed pseudo-random sequence, so the stars land in the same places on every visit.
function starRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
}

// Places an object at depth z and gives it the stretch of scroll during which it is in front of the camera.
function placeInSpace(element, x, y, z, seenFrom, seenUntil = SEEN_UNTIL) {
  element.style.setProperty("--x", String(x));
  element.style.setProperty("--y", `${y}px`);
  element.style.setProperty("--z", `${-z}px`);
  element.style.setProperty("--in", `${Math.round((z - seenFrom) * SCROLL_PER_Z)}px`);
  element.style.setProperty("--out", `${Math.round((z - seenUntil) * SCROLL_PER_Z)}px`);
  return element;
}

// The flight path is one steady turn to the left: over the whole trip it goes once around the sun, like an orbit.
// It runs straight at the start and at the end, so the solar system and the finale face you head-on, and eases between.
// Distances along the path are the same depths the rest of the code uses (z), so fades and snap stops are unchanged.
const PATH_TURNS = 1;
const PATH_EASE = 6000;
// The path is straight for this long before the end, so the camera reaches the finale facing it.
const PATH_STRAIGHT_END = 2500;
// The path is worked out once, in steps of this many pixels, from a little before the start to a little after the end.
const PATH_STEP = 20;
const PATH_MARGIN = 3000;
// A distant sun hangs in the sky at this heading (radians, negative is left). Going once around, it crosses the view
// near the start and comes back for the finale.
const SUN_HEADING = -0.35;
const SUN_FADE_FROM = 500;
const SUN_FADE_IN = 1500;
// The camera looks into the turn, along the heading this far ahead of the eye, as a traveller would.
const LOOK_AHEAD = 1500;
// On phones every card stands on the path's centre line. A point at distance s along a steady bend is seen at half the
// turn the path makes over s, so looking ahead half the way to where the camera stops (eye to card) centres that card.
const LOOK_AHEAD_SINGLE_LANE = 700;
let lookAhead = LOOK_AHEAD;
let pathEnd = 0;
let pathTable = [];
let eyeDistance = 0;
let cameraFrame = 0;

function smoothStep(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t * t * (3 - 2 * t);
}

function turnStrength(z) {
  return smoothStep((z - Z_HERO) / PATH_EASE) * smoothStep((pathEnd - PATH_STRAIGHT_END - z) / PATH_EASE);
}

// Walks the path once: the heading turns by the same amount per step (scaled by turnStrength), and each step moves
// forward along that heading. x is sideways, z is forward, turn is the heading in radians.
function buildPath() {
  let strengthSum = 0;
  for (let z = -PATH_MARGIN; z < pathEnd + PATH_MARGIN; z += PATH_STEP) strengthSum += turnStrength(z) * PATH_STEP;
  const turnPerPixel = (PATH_TURNS * 2 * Math.PI) / strengthSum;
  pathTable = [];
  let point = { x: 0, z: -PATH_MARGIN, turn: 0 };
  for (let z = -PATH_MARGIN; z <= pathEnd + PATH_MARGIN; z += PATH_STEP) {
    pathTable.push(point);
    const turn = point.turn - turnStrength(z) * PATH_STEP * turnPerPixel;
    point = { x: point.x + Math.sin(turn) * PATH_STEP, z: point.z + Math.cos(turn) * PATH_STEP, turn };
  }
}

// The path at a depth, read from the table between its two nearest steps.
function pathAt(z) {
  const position = Math.min(pathTable.length - 1, Math.max(0, (z + PATH_MARGIN) / PATH_STEP));
  const before = pathTable[Math.floor(position)];
  const after = pathTable[Math.min(pathTable.length - 1, Math.floor(position) + 1)];
  const share = position - Math.floor(position);
  return {
    x: before.x + (after.x - before.x) * share,
    z: before.z + (after.z - before.z) * share,
    turn: before.turn + (after.turn - before.turn) * share,
  };
}

// Each object stands on the path at its depth and turns to face anyone travelling along it.
function placeOnPath(element) {
  const point = pathAt(-parseFloat(element.style.getPropertyValue("--z")));
  element.style.setProperty("--px", `${point.x.toFixed(1)}px`);
  element.style.setProperty("--pz", `${(-point.z).toFixed(1)}px`);
  element.style.setProperty("--turn", `${(-point.turn).toFixed(4)}rad`);
}

// The camera's place on the path follows the scroll position directly. The eye sits eyeDistance in front of the scene's
// zero plane, so the camera turns about the eye, not about a point ahead of it.
function updateCamera() {
  cameraFrame = 0;
  const panel = panels[TAB_WATCH];
  const track = panel.querySelector(".space-track");
  if (panel.hidden || !track) return;
  const trackTop = track.getBoundingClientRect().top + window.scrollY;
  const camera = Math.min(pathEnd, Math.max(0, (window.scrollY - trackTop) / SCROLL_PER_Z));
  const eye = camera - eyeDistance;
  const point = pathAt(eye);
  const turn = pathAt(eye + lookAhead).turn;
  track.querySelector(".space").style.transform = `translateZ(${eyeDistance}px) rotateY(${turn}rad) translate3d(${-point.x}px, 0, ${point.z}px)`;
  // Turned square to the camera, a planet stays round; seen at the path's angle it would squash into an oval.
  for (const planet of track.querySelectorAll(".space-planet")) {
    planet.style.setProperty("--face", `${(-parseFloat(planet.style.getPropertyValue("--turn")) - turn).toFixed(4)}rad`);
  }
  // The sun is shown only while it is ahead of the camera; behind, its place on screen has no meaning.
  const sun = track.querySelector(".space-sun");
  const sunAngle = SUN_HEADING - turn;
  const sunAhead = Math.cos(sunAngle) > 0.3;
  sun.style.translate = sunAhead ? `${eyeDistance * Math.tan(sunAngle)}px 0` : "";
  sun.style.opacity = sunAhead ? String(smoothStep((camera - SUN_FADE_FROM) / SUN_FADE_IN)) : "0";
  updateRailNow(track);
  updateCaption(track, trackTop);
  loadPostersAhead(track, window.scrollY - trackTop);
}

// Lazy loading goes by where a poster sits on the flat page, not where it shows in the scene, so Safari never loads one
// far down the path. Each poster is loaded instead once its card is this much scroll away from coming into view.
const POSTER_LOAD_AHEAD = 2000;

function loadPostersAhead(track, y) {
  for (const img of track.querySelectorAll('.space-card img[loading="lazy"]')) {
    if (parseFloat(img.closest(".space-card").style.getPropertyValue("--in")) <= y + POSTER_LOAD_AHEAD) img.loading = "eager";
  }
}

function scheduleCamera() {
  if (!cameraFrame) cameraFrame = requestAnimationFrame(updateCamera);
}

window.addEventListener("scroll", scheduleCamera, { passive: true });
window.addEventListener("resize", scheduleCamera);

function createPhaseSign(section, sagaLabel) {
  const sign = createElement("div", "space-obj space-sign");
  sign.dataset.phase = section.phase;
  if (sagaLabel) sign.append(createElement("p", "space-saga", sagaLabel));
  sign.append(createElement("h3", "space-title", phaseLabel(section.phase)));
  const firstYear = formatNumber(section.titles[0].year);
  const lastYear = formatNumber(section.titles[section.titles.length - 1].year);
  const facts = createElement("p", "space-facts");
  const counter = createElement("span", "phase-count");
  sectionCounters.push({ element: counter, titles: section.titles });
  facts.append(createElement("span", "", firstYear === lastYear ? firstYear : `${firstYear}–${lastYear}`), counter);
  sign.append(facts);
  return sign;
}

// Every title is a poster card. Side titles (one-shots, side series) are smaller and ride higher on an outer lane.
function createSpaceCard(title) {
  const holder = createElement("ul", isMainTitle(title) ? "space-obj space-card" : "space-obj space-card is-side");
  holder.dataset.id = title.id;
  holder.append(createCard(title));
  return holder;
}

// A planet is a ball, so it always faces the camera; a ringed one gets its ring in two halves, the far half behind the ball.
function createPlanet(phase) {
  const planet = createElement("div", "space-obj space-planet");
  planet.dataset.phase = phase;
  planet.setAttribute("aria-hidden", "true");
  planet.append(createElement("span", "space-planet-ring is-far"), createElement("span", "space-planet-ball"), createElement("span", "space-planet-ring is-near"));
  return planet;
}

// The first screen: the title in space, your progress, and how to move.
function createHero() {
  const hero = createElement("div", "space-obj space-hero");
  const eyebrow = document.querySelector(".masthead .eyebrow");
  if (eyebrow) hero.append(eyebrow);
  const name = createElement("p", "space-hero-title", "Multiverse");
  name.setAttribute("aria-hidden", "true");
  const count = createElement("p", "space-hero-count");
  sectionCounters.push({ element: count, titles: TITLES });
  const hint = createElement("p", "space-hero-hint", t("scrollToFly"));
  hint.prepend(createIcon(ICON_DOWN));
  hero.append(name, count, createSolarSystem(), hint);
  return hero;
}

// Every phase at a glance: a planet on its own orbit around a sun, outer orbits slower. A planet flies to its phase.
function createSolarSystem() {
  const system = createElement("div", "system");
  const plane = createElement("div", "system-plane");
  plane.append(createElement("span", "system-sun"));
  watchSections.forEach((section, index) => {
    const orbit = createElement("div", "system-orbit");
    orbit.style.setProperty("--orbit", index);
    const body = createElement("div", "system-body");
    const planet = createElement("button", "system-planet");
    planet.type = "button";
    planet.dataset.phase = section.phase;
    planet.setAttribute("aria-label", phaseLabel(section.phase));
    planet.append(createElement("span", "system-number", formatNumber(section.phase)), createElement("span", "system-label", phaseLabel(section.phase)));
    planet.addEventListener("click", () => flyToPhase(section.phase));
    body.append(planet);
    orbit.append(body);
    plane.append(orbit);
  });
  system.append(plane);
  return system;
}

function flyToPhase(phase) {
  const track = panels[TAB_WATCH].querySelector(".space-track");
  const stop = track.querySelector(`.space-stop[data-phase="${phase}"]`);
  flyTo(track.getBoundingClientRect().top + window.scrollY + stop.offsetTop, () => {});
}

// The side rail: evenly spaced small ticks, plus a stronger tick where each phase starts. The CSS widens and brightens
// the ticks around the scroll position. It works as a slider: drag to scrub, tap or click to fly to the nearest title,
// hover to see what is there, and arrow, page, Home and End keys to step through titles and phases.
const RAIL_TICKS = 24;
const RAIL_TICK_CLEARANCE = 0.02;
const RAIL_DRAG_START_PX = 4;
let railPhases = [];
let railDrag = null;

function createRail(track) {
  const rail = createElement("nav", "space-rail");
  rail.tabIndex = 0;
  rail.setAttribute("role", "slider");
  rail.setAttribute("aria-label", t("tabWatch"));
  rail.setAttribute("aria-valuemin", "0");
  rail.setAttribute("aria-valuemax", "100");
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  railPhases = railStops(track).filter(stop => stop.phase);
  for (const phase of railPhases) {
    const tick = createElement("span", "space-rail-tick is-phase");
    tick.style.setProperty("--at", (phase.top / maxScroll).toFixed(4));
    rail.append(tick);
  }
  for (let index = 0; index < RAIL_TICKS; index++) {
    const at = index / (RAIL_TICKS - 1);
    if (railPhases.some(phase => Math.abs(phase.top / maxScroll - at) < RAIL_TICK_CLEARANCE)) continue;
    const tick = createElement("span", "space-rail-tick");
    tick.style.setProperty("--at", at.toFixed(4));
    rail.append(tick);
  }
  rail.append(createElement("span", "space-rail-now"), createElement("span", "space-rail-peek"));

  rail.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    event.preventDefault();
    rail.setPointerCapture(event.pointerId);
    railDrag = { startY: event.clientY, scrubbing: false };
    showRailPeek(rail, event);
  });
  rail.addEventListener("pointermove", event => {
    if (!railDrag && event.pointerType !== "mouse") return;
    showRailPeek(rail, event);
    if (!railDrag) return;
    if (!railDrag.scrubbing && Math.abs(event.clientY - railDrag.startY) > RAIL_DRAG_START_PX) {
      railDrag.scrubbing = true;
      stopFlight();
      document.documentElement.classList.add("is-gliding");
    }
    if (railDrag.scrubbing) window.scrollTo(0, railScrollAt(rail, event));
  });
  rail.addEventListener("pointerup", event => {
    if (!railDrag) return;
    railDrag = null;
    if (event.pointerType !== "mouse") rail.classList.remove("is-peeking");
    const stop = nearestStop(railStops(track), railScrollAt(rail, event));
    flyTo(stop.top, () => {});
  });
  rail.addEventListener("pointercancel", () => {
    railDrag = null;
    rail.classList.remove("is-peeking");
    document.documentElement.classList.remove("is-gliding");
  });
  rail.addEventListener("pointerleave", () => {
    if (!railDrag) rail.classList.remove("is-peeking");
  });
  rail.addEventListener("keydown", event => {
    const stops = railStops(track);
    const current = stops.indexOf(nearestStop(stops, window.scrollY));
    let target = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") target = stops[current + 1];
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") target = stops[current - 1];
    else if (event.key === "PageDown") target = stops.slice(current + 1).find(stop => stop.phase);
    else if (event.key === "PageUp") target = stops.slice(0, current).reverse().find(stop => stop.phase);
    else if (event.key === "Home") target = stops[0];
    else if (event.key === "End") target = stops[stops.length - 1];
    else return;
    event.preventDefault();
    if (target) flyTo(target.top, () => {});
  });
  return rail;
}

// Every titled stop that is still live, as a scroll position and a name.
function railStops(track) {
  const trackTop = track.getBoundingClientRect().top + window.scrollY;
  const stops = [];
  for (const stop of track.querySelectorAll(".space-stop:not(.is-dimmed)")) {
    if (stop.dataset.id) stops.push({ top: trackTop + stop.offsetTop, label: titlesById.get(stop.dataset.id).title });
    else if (stop.dataset.phase) stops.push({ top: trackTop + stop.offsetTop, label: phaseLabel(Number(stop.dataset.phase)), phase: stop.dataset.phase });
  }
  return stops;
}

function nearestStop(stops, top) {
  let nearest = stops[0];
  for (const stop of stops) if (Math.abs(stop.top - top) < Math.abs(nearest.top - top)) nearest = stop;
  return nearest;
}

function railScrollAt(rail, event) {
  const box = rail.getBoundingClientRect();
  const fraction = Math.min(1, Math.max(0, (event.clientY - box.top) / box.height));
  return fraction * (document.documentElement.scrollHeight - window.innerHeight);
}

function showRailPeek(rail, event) {
  const box = rail.getBoundingClientRect();
  const peek = rail.querySelector(".space-rail-peek");
  peek.textContent = nearestStop(railStops(rail.closest(".space-track")), railScrollAt(rail, event)).label;
  peek.style.top = `${Math.min(box.height, Math.max(0, event.clientY - box.top))}px`;
  rail.classList.add("is-peeking");
}

// The label beside the rail names the phase you are in, and the slider reports where you are.
function updateRailNow(track) {
  const rail = track.querySelector(".space-rail");
  if (!rail) return;
  let current = railPhases[0];
  for (const phase of railPhases) if (phase.top <= window.scrollY + 1) current = phase;
  const now = rail.querySelector(".space-rail-now");
  if (now.textContent !== current.label) {
    now.textContent = current.label;
    rail.setAttribute("aria-valuetext", current.label);
  }
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  rail.setAttribute("aria-valuenow", String(Math.round((window.scrollY / maxScroll) * 100)));
}

// The masthead's parts move into one slim bar: brand, tabs, filters, search, language, and progress as a hairline.
// The header in two parts: brand, search and language along the top, and the views with the filter button in a dock
// (at the bottom on phones, in the top row on wide screens). The filters open as a popover, in the top layer, so a
// moving part never carries them.
function buildSlimBar() {
  const inner = document.querySelector(".toolbar-inner");
  const brand = createElement("div", "bar-brand");
  brand.append(document.querySelector(".masthead .wordmark"));
  const actions = createElement("div", "bar-actions");
  actions.append(document.getElementById("search-open"), document.getElementById("language"));
  const filterOpen = createElement("button", "filter-open");
  filterOpen.type = "button";
  filterOpen.setAttribute("popovertarget", "filters");
  filterOpen.setAttribute("aria-label", t("filterTitles"));
  filterOpen.append(createIcon(ICON_FILTER), createElement("span", "filter-open-label"));
  filtersEl.popover = "auto";
  filtersEl.addEventListener("click", event => {
    if (!event.target.closest(".chip")) return;
    updateFilterLabel();
    filtersEl.hidePopover();
  });
  const dock = createElement("div", "bar-dock");
  dock.append(document.getElementById("tabs"), filterOpen);
  inner.querySelector(".toolbar-row").remove();
  inner.prepend(brand);
  inner.append(actions);
  document.getElementById("toolbar").append(dock);
  updateFilterLabel();
}

function updateFilterLabel() {
  document.querySelector(".filter-open-label").textContent = filtersEl.querySelector('.chip[aria-pressed="true"]').textContent;
}

// The bar tucks away while you scroll down and comes back as soon as you scroll up, or near the top of the page.
// Small moves are ignored so a settle or a shaky finger doesn't make it flicker.
const CHROME_ALWAYS_ABOVE = 80;
const CHROME_MIN_MOVE = 12;
let chromeLastY = 0;

function updateChrome() {
  const y = window.scrollY;
  if (y < CHROME_ALWAYS_ABOVE) {
    document.documentElement.classList.remove("is-chrome-tucked");
    chromeLastY = y;
    return;
  }
  if (Math.abs(y - chromeLastY) < CHROME_MIN_MOVE) return;
  document.documentElement.classList.toggle("is-chrome-tucked", y > chromeLastY);
  chromeLastY = y;
}

window.addEventListener("scroll", updateChrome, { passive: true });

// Filters dim what doesn't match instead of removing it, so the flight path keeps its length and nothing jumps; scrolling no longer stops at dimmed cards.
function dimByFilter() {
  for (const holder of panels[TAB_WATCH].querySelectorAll(".space-card, .space-stop[data-id]")) {
    holder.classList.toggle("is-dimmed", !isShownByFilter(titlesById.get(holder.dataset.id)));
  }
}

// The nearest distance at which an object is still whole on screen, as the curved path shows it. On a bend, stepping back
// can swing an object out of view as well as into it, so every distance is tried; if none fits, the least overflow wins.
// The rail sits on the right edge, so that much room is kept clear on both sides to keep a card centred in what is left.
// Above and below, the bar and the filters take room the card must stay clear of.
const RAIL_ROOM = 36;
const BEST_VIEW_EDGE_VERTICAL = 76;

function bestViewDistance(holder, perspective, lane, nearest) {
  const z = -parseFloat(holder.style.getPropertyValue("--z"));
  const offset = Number(holder.style.getPropertyValue("--x")) * lane;
  const half = holder.offsetWidth / 2;
  const halfHeight = holder.offsetHeight / 2 + Math.abs(parseFloat(holder.style.getPropertyValue("--y")));
  const room = window.innerWidth / 2 - BEST_VIEW_EDGE - RAIL_ROOM;
  const roomVertical = window.innerHeight / 2 - BEST_VIEW_EDGE_VERTICAL;
  const point = pathAt(z);
  const centre = { x: point.x + offset * Math.cos(point.turn), z: -point.z + offset * Math.sin(point.turn) };
  const edges = [offset - half, offset + half].map(side => ({ x: point.x + side * Math.cos(point.turn), z: -point.z + side * Math.sin(point.turn) }));
  let best = nearest;
  let bestOverflow = Infinity;
  for (let distance = nearest; distance <= BEST_VIEW_MAX; distance += BEST_VIEW_STEP) {
    const overflowVertical = halfHeight * screenScale(centre, z - distance, perspective) - roomVertical;
    const overflow = Math.max(overflowVertical, ...edges.map(edge => Math.abs(screenOffset(edge, z - distance, perspective)) - room));
    if (overflow <= 0) return distance;
    if (overflow < bestOverflow) {
      best = distance;
      bestOverflow = overflow;
    }
  }
  return best;
}

// Where a point of the scene lands on screen, in pixels from the centre, with the camera at this depth (as updateCamera places it).
function screenOffset(point, camera, perspective) {
  const eye = camera - perspective;
  const eyePoint = pathAt(eye);
  const turn = pathAt(eye + lookAhead).turn;
  const dx = point.x - eyePoint.x;
  const dz = point.z + eyePoint.z;
  const viewX = dx * Math.cos(turn) + dz * Math.sin(turn);
  const viewZ = -dx * Math.sin(turn) + dz * Math.cos(turn) + perspective;
  return (viewX * perspective) / (perspective - viewZ);
}

// How much bigger or smaller than its own size a point of the scene is drawn, with the camera at this depth.
function screenScale(point, camera, perspective) {
  const eye = camera - perspective;
  const eyePoint = pathAt(eye);
  const turn = pathAt(eye + lookAhead).turn;
  const dx = point.x - eyePoint.x;
  const dz = point.z + eyePoint.z;
  const viewZ = -dx * Math.sin(turn) + dz * Math.cos(turn) + perspective;
  return perspective / (perspective - viewZ);
}

// One stop per card and per phase sign, at the scroll position where the camera is that distance away from it.
// Stops must keep the watch order, or settling forward would skip a title or step back one. A small card can be seen
// whole from closer than the bigger card before it, so an earlier stop is pulled back (a farther view still fits).
const STOP_MIN_GAP = 140;
// Phones are too narrow for two lanes of cards side by side, so there every card stands on the centre line and is seen
// one at a time. Each one goes this far past its stop, before it grows over the next one behind it.
const SINGLE_LANE_QUERY = "(max-width: 899px)";
// One at a time: a card arrives a little after the previous stop, as the card before starts to leave, and is gone this
// far past its own stop. Nothing stands beside it, so it may come closer than BEST_VIEW_MIN, as close as it still fits.
const CARD_ARRIVES_PAST_STOP = 40;
const CARD_GONE_PAST_STOP = 180;
// Every card is seen over about the same stretch, so its fade-out (the last quarter) always starts past its stop.
const CARD_SEEN_BEFORE_STOP = 480;
const BEST_VIEW_MIN_SINGLE_LANE = -300;

function addSnapStops(track) {
  const perspective = parseFloat(getComputedStyle(track.querySelector(".space-view")).perspective);
  const stops = [];
  for (const holder of track.querySelectorAll(".space-card, .space-sign")) {
    const z = -parseFloat(holder.style.getPropertyValue("--z"));
    const stop = createElement("div", "space-stop");
    if (holder.dataset.id) stop.dataset.id = holder.dataset.id;
    if (holder.dataset.phase) stop.dataset.phase = holder.dataset.phase;
    const nearest = track.classList.contains("is-single-lane") && holder.classList.contains("space-card") ? BEST_VIEW_MIN_SINGLE_LANE : BEST_VIEW_MIN;
    stops.push({ element: stop, holder, top: Math.round((z - bestViewDistance(holder, perspective, parseFloat(getComputedStyle(holder).getPropertyValue("--lane")), nearest)) * SCROLL_PER_Z) });
  }
  for (let index = stops.length - 2; index >= 0; index--) {
    stops[index].top = Math.min(stops[index].top, stops[index + 1].top - STOP_MIN_GAP);
  }
  if (track.classList.contains("is-single-lane")) {
    stops.forEach((stop, index) => {
      if (!stop.holder.classList.contains("space-card")) return;
      const previous = stops[index - 1];
      const arrives = Math.max(parseFloat(stop.holder.style.getPropertyValue("--in")), stop.top - CARD_SEEN_BEFORE_STOP, previous ? previous.top + CARD_ARRIVES_PAST_STOP : -Infinity);
      stop.holder.style.setProperty("--in", `${arrives}px`);
      stop.holder.style.setProperty("--out", `${stop.top + CARD_GONE_PAST_STOP}px`);
    });
  }
  for (const stop of stops) {
    stop.element.style.top = `${stop.top}px`;
    track.append(stop.element);
  }
}

// The lanes, card sizes and every stop are worked out for the width the scene was built at, so a new width (a resized
// window, a turned phone) rebuilds it, keeping you at the same stop. Height alone is left alone: mobile browsers change
// it while you scroll, as their address bar shows and hides. A hidden scene can't be measured, so it waits for the tab.
const REBUILD_AFTER_RESIZE_MS = 200;
let builtForWidth = 0;
let rebuildTimer = 0;

function rebuildForWidth() {
  const panel = panels[TAB_WATCH];
  const track = panel.querySelector(".space-track");
  if (!track || panel.hidden || window.innerWidth === builtForWidth) return;
  const trackTop = track.getBoundingClientRect().top + window.scrollY;
  let current = null;
  for (const stop of track.querySelectorAll(".space-stop")) {
    if (current === null || Math.abs(trackTop + stop.offsetTop - window.scrollY) < Math.abs(trackTop + current.offsetTop - window.scrollY)) current = stop;
  }
  const selector = current.dataset.id ? `.space-stop[data-id="${current.dataset.id}"]` : current.dataset.phase ? `.space-stop[data-phase="${current.dataset.phase}"]` : null;
  const atTop = window.scrollY < CHROME_ALWAYS_ABOVE;
  // The end sign has no title or phase to come back to, so there the same share of the trip is kept instead.
  const share = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
  stopFlight();
  // The eyebrow sits in the old hero; it goes back to the masthead so the new hero can take it.
  const eyebrow = track.querySelector(".space-hero .eyebrow");
  if (eyebrow) document.querySelector(".masthead .brand").prepend(eyebrow);
  track.remove();
  renderWatch();
  const newTrack = panel.querySelector(".space-track");
  const target = atTop || !selector ? null : newTrack.querySelector(selector);
  if (atTop) window.scrollTo(0, 0);
  else if (target) window.scrollTo(0, newTrack.getBoundingClientRect().top + window.scrollY + target.offsetTop);
  else window.scrollTo(0, share * (document.documentElement.scrollHeight - window.innerHeight));
  settledAt = window.scrollY;
}

window.addEventListener("resize", () => {
  clearTimeout(rebuildTimer);
  rebuildTimer = setTimeout(rebuildForWidth, REBUILD_AFTER_RESIZE_MS);
});

function renderWatch() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    renderWatchFlat();
    return;
  }
  const panel = panels[TAB_WATCH];
  if (panel.querySelector(".space-track")) {
    dimByFilter();
    return;
  }
  panel.replaceChildren();
  sectionCounters = [];

  const track = createElement("div", "space-track");
  const singleLane = matchMedia(SINGLE_LANE_QUERY).matches;
  track.classList.toggle("is-single-lane", singleLane);
  lookAhead = singleLane ? LOOK_AHEAD_SINGLE_LANE : LOOK_AHEAD;
  const view = createElement("div", "space-view");
  const space = createElement("div", "space");
  view.append(space);
  track.append(view);

  // A rebuild after a resize finds the header already built.
  if (!document.querySelector(".bar-dock")) buildSlimBar();
  builtForWidth = window.innerWidth;
  space.append(placeInSpace(createHero(), 0, HERO_DROP, Z_HERO, SEEN_FROM_TITLE, HERO_GONE_AT));

  let z = Z_START;
  let lastSaga = null;
  let lane = 1;
  let lastCardZ = null;
  // On the centre line a sign would show around the last card of the phase before, so it appears once that card is passed.
  const signSeenFrom = signZ => (singleLane && lastCardZ !== null ? Math.min(SEEN_FROM_TITLE, signZ - lastCardZ + SEEN_UNTIL) : SEEN_FROM_TITLE);
  watchSections.forEach((section, index) => {
    const sagaLabel = section.saga !== lastSaga ? dataText("sagas", section.saga) : null;
    lastSaga = section.saga;

    const signZ = z;
    space.append(placeInSpace(createPhaseSign(section, sagaLabel), 0, -40, signZ, signSeenFrom(signZ)));
    const planet = createPlanet(section.phase);
    // A planet shows from far off, but never on the first screen, which belongs to the solar system.
    const planetZ = z + Z_PLANET_BEHIND_TITLE;
    space.append(placeInSpace(planet, index % 2 === 0 ? 3.4 : -3.4, -160, planetZ, Math.min(SEEN_FROM_PLANET, planetZ - Z_HERO)));
    z += Z_AFTER_PHASE_TITLE;

    for (const title of section.titles) {
      const isMain = isMainTitle(title);
      // A card behind the phase name would show through its letters, so it appears only once the name has gone.
      const seenFrom = Math.min(SEEN_FROM_CARD, z - signZ + SEEN_UNTIL);
      if (singleLane) space.append(placeInSpace(createSpaceCard(title), 0, CAPTION_ROOM, z, seenFrom));
      else space.append(placeInSpace(createSpaceCard(title), lane, isMain ? 10 : -150, z, seenFrom));
      lastCardZ = z;
      lane = -lane;
      if (singleLane) z += isMain ? Z_MAIN_STEP_SINGLE_LANE : Z_SIDE_STEP_SINGLE_LANE;
      else z += isMain ? Z_MAIN_STEP : Z_SIDE_STEP;
    }
    z += Z_AFTER_PHASE;
  });

  // "To be continued" passes like a sign; then, like a post-credits scene, one last card the camera stops FINALE_VIEW short of.
  z += Z_BEFORE_FINALE;
  space.append(placeInSpace(createElement("p", "space-obj space-sign space-end", t("toBeContinued")), 0, -20, z, signSeenFrom(z)));
  z += Z_TO_POST_CREDITS;
  const postCredits = createElement("div", "space-obj space-post-credits");
  postCredits.append(
    createElement("p", "space-return", t("avengersReturn")),
    createElement("p", "space-return-next", `${NEXT_AVENGERS.title} · ${formatDate(NEXT_AVENGERS.released)}`),
  );
  space.append(placeInSpace(postCredits, 0, -20, z + FINALE_VIEW, SEEN_FROM_TITLE, FINALE_SHOWN_FROM));

  const random = starRandom(7);
  for (let starZ = 0; starZ < z + SEEN_FROM_TITLE; starZ += Z_STAR_STEP) {
    const star = createElement("span", "space-obj space-star");
    star.setAttribute("aria-hidden", "true");
    space.append(placeInSpace(star, (random() - 0.5) * 7, (random() - 0.5) * 1400, starZ, SEEN_FROM_TITLE));
  }

  pathEnd = z;
  panel.append(track);
  buildPath();
  for (const object of space.children) placeOnPath(object);
  const sun = createElement("span", "space-sun");
  sun.setAttribute("aria-hidden", "true");
  view.prepend(sun);

  track.style.setProperty("--scroll-length", `${Math.round(z * SCROLL_PER_Z)}px`);
  eyeDistance = parseFloat(getComputedStyle(view).perspective);
  track.addEventListener("click", onCardOpen, true);
  addSnapStops(track);
  track.append(createRail(track));
  dimByFilter();
  updateSectionCounters();
  buildCaption(track, view);
  updateCamera();
}

// Owner's call (20 Dec 2026): a mouse wheel moves in coarse steps that jolt the camera, so wheel steps glide here
// and settle on the next stop ahead. Trackpads and touch already scroll smoothly and stay native. Card taps fly with flyTo instead.
const WHEEL_EASE = 0.14;
const WHEEL_SETTLE_MS = 160;
const WHEEL_LINE_PX = 40;
const WHEEL_NOTCH = 120;
let glideTarget = null;
let glideFrame = 0;
let wheelSettleTimer = 0;

// Mouse wheels report whole lines, or in Chrome and Safari a wheelDelta in steps of 120; trackpads report neither.
function isMouseWheel(event) {
  return event.deltaMode !== WheelEvent.DOM_DELTA_PIXEL || (event.wheelDeltaY !== 0 && event.wheelDeltaY % WHEEL_NOTCH === 0);
}

function onWheel(event) {
  const panel = panels[TAB_WATCH];
  if (panel.hidden || !panel.querySelector(".space-track")) return;
  if (event.ctrlKey || document.querySelector("dialog[open]") || !isMouseWheel(event)) return;
  event.preventDefault();
  cancelAnimationFrame(flightFrame);
  flightFrame = 0;
  const delta = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? event.deltaY * WHEEL_LINE_PX : event.deltaY;
  wheelDirection = Math.sign(delta);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  glideTarget = Math.min(maxScroll, Math.max(0, (glideTarget === null ? window.scrollY : glideTarget) + delta));
  document.documentElement.classList.add("is-gliding");
  clearTimeout(wheelSettleTimer);
  wheelSettleTimer = setTimeout(settleOnStop, WHEEL_SETTLE_MS);
  if (!glideFrame) glideFrame = requestAnimationFrame(glide);
}

// Once the wheel rests, the target moves on to the next live stop in the wheel's direction, if one is near.
function settleOnStop() {
  wheelSettleTimer = 0;
  const stop = stopInDirection(glideTarget, wheelDirection);
  if (stop !== null) glideTarget = stop;
  if (!glideFrame) glideFrame = requestAnimationFrame(glide);
}

// Snapping only ever goes the way you were scrolling: to the nearest live stop ahead of that direction, within SNAP_REACH.
// A stop you are already on counts as ahead. Behind you, or too far ahead, nothing pulls.
const SNAP_REACH = 1000;
const SNAP_IDLE_MS = 140;
let wheelDirection = 0;
let settledAt = 0;
let snapTimer = 0;
let touching = false;

function stopInDirection(from, direction) {
  const track = panels[TAB_WATCH].querySelector(".space-track");
  if (!track || !direction) return null;
  const trackTop = track.getBoundingClientRect().top + window.scrollY;
  let best = null;
  for (const stop of track.querySelectorAll(".space-stop:not(.is-dimmed)")) {
    const top = trackTop + stop.offsetTop;
    const ahead = (top - from) * direction;
    if (ahead < -1 || ahead > SNAP_REACH) continue;
    if (best === null || Math.abs(top - from) < Math.abs(best - from)) best = top;
  }
  return best;
}

// Trackpads, touch and keys scroll natively; once the page rests (and no finger is down), it settles forward.
function onScrollRest() {
  snapTimer = 0;
  const panel = panels[TAB_WATCH];
  const scriptIsMoving = document.documentElement.classList.contains("is-gliding");
  if (panel.hidden || touching || scriptIsMoving || document.querySelector("dialog[open]")) {
    if (!touching) settledAt = window.scrollY;
    return;
  }
  const direction = Math.sign(window.scrollY - settledAt);
  settledAt = window.scrollY;
  const stop = stopInDirection(window.scrollY, direction);
  if (stop !== null && Math.abs(stop - window.scrollY) >= 1) flyTo(stop, () => { settledAt = window.scrollY; });
}

window.addEventListener("scroll", () => {
  clearTimeout(snapTimer);
  snapTimer = setTimeout(onScrollRest, SNAP_IDLE_MS);
}, { passive: true });
window.addEventListener("touchstart", () => { touching = true; }, { passive: true });
function onTouchEnd() {
  touching = false;
  clearTimeout(snapTimer);
  snapTimer = setTimeout(onScrollRest, SNAP_IDLE_MS);
}

window.addEventListener("touchend", onTouchEnd, { passive: true });
window.addEventListener("touchcancel", onTouchEnd, { passive: true });

// Each frame covers a share of the remaining distance (at least a pixel, so it always arrives).
function glide() {
  const distance = glideTarget - window.scrollY;
  if (Math.abs(distance) < 1) {
    window.scrollTo(0, glideTarget);
    glideFrame = 0;
    if (!wheelSettleTimer) {
      glideTarget = null;
      document.documentElement.classList.remove("is-gliding");
    }
    return;
  }
  window.scrollTo(0, window.scrollY + Math.sign(distance) * Math.max(Math.abs(distance) * WHEEL_EASE, 1));
  glideFrame = requestAnimationFrame(glide);
}

window.addEventListener("wheel", onWheel, { passive: false });

// A tap on a card first flies the camera to that card's best view, then opens its details.
// It listens in the capture phase so the card's own "open details" click never runs.
function onCardOpen(event) {
  const open = event.target.closest(".space-card .card-open, .space-card .tl-open");
  if (!open) return;
  event.stopPropagation();
  const id = open.closest(".space-card").dataset.id;
  const track = panels[TAB_WATCH].querySelector(".space-track");
  const top = track.getBoundingClientRect().top + window.scrollY + track.querySelector(`.space-stop[data-id="${id}"]`).offsetTop;
  if (Math.abs(top - window.scrollY) < 1) {
    openDetail(id);
    return;
  }
  flyTo(top, () => openDetail(id));
}

let flightFrame = 0;

// One eased move (slow start, slow finish) from here to the target, then the callback.
function stopFlight() {
  cancelAnimationFrame(glideFrame);
  glideFrame = 0;
  glideTarget = null;
  clearTimeout(wheelSettleTimer);
  wheelSettleTimer = 0;
  cancelAnimationFrame(flightFrame);
  flightFrame = 0;
}

function flyTo(top, then) {
  stopFlight();
  const from = window.scrollY;
  const distance = top - from;
  const duration = Math.min(FLIGHT_MAX_MS, Math.max(FLIGHT_MIN_MS, Math.abs(distance) * FLIGHT_MS_PER_PX));
  const start = performance.now();
  document.documentElement.classList.add("is-gliding");
  const step = now => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
    window.scrollTo(0, from + distance * eased);
    if (progress < 1) {
      flightFrame = requestAnimationFrame(step);
      return;
    }
    flightFrame = 0;
    document.documentElement.classList.remove("is-gliding");
    then();
  };
  flightFrame = requestAnimationFrame(step);
}

function stopTopFor(id) {
  const track = panels[TAB_WATCH].querySelector(".space-track");
  const stop = track && track.querySelector(`.space-stop[data-id="${id}"]`);
  return stop ? track.getBoundingClientRect().top + window.scrollY + stop.offsetTop : null;
}

// On phones the poster stands alone and its title is set large under it, like a film's opening title card, with where
// it falls in its phase. The caption follows the scroll: full at a title's stop, fading out on the way to the next,
// and changing title only while it is faded out. It repeats the card's own text, so screen readers skip it.
const CAPTION_ROOM = -90;
const CAPTION_FULL_WITHIN = 60;
const CAPTION_FADE_OVER = 180;
const CAPTION_RISE = 14;
let captionStops = [];
let captionPlaces = new Map();
let captionShownId = null;

function buildCaption(track, view) {
  captionShownId = null;
  if (!track.classList.contains("is-single-lane")) return;
  captionStops = [...track.querySelectorAll(".space-stop[data-id]")].map(stop => ({ top: stop.offsetTop, id: stop.dataset.id }));
  captionPlaces = new Map();
  for (const section of watchSections) section.titles.forEach((title, index) => captionPlaces.set(title.id, { section, index }));
  const caption = createElement("div", "space-caption");
  caption.setAttribute("aria-hidden", "true");
  caption.append(createElement("p", "space-caption-count"), createElement("p", "space-caption-title"), createElement("div", "space-caption-meta"));
  view.append(caption);
}

function updateCaption(track, trackTop) {
  const caption = track.querySelector(".space-caption");
  if (!caption) return;
  const y = window.scrollY - trackTop;
  let current = null;
  for (const stop of captionStops) if (current === null || Math.abs(stop.top - y) < Math.abs(current.top - y)) current = stop;
  const distance = Math.abs(current.top - y);
  const shown = 1 - smoothStep((distance - CAPTION_FULL_WITHIN) / CAPTION_FADE_OVER);
  caption.style.opacity = shown.toFixed(3);
  caption.style.translate = `0 ${((1 - shown) * CAPTION_RISE * Math.sign(current.top - y)).toFixed(1)}px`;
  if (shown > 0 && current.id !== captionShownId) showCaption(caption, current.id);
}

function showCaption(caption, id) {
  const title = titlesById.get(id);
  const place = captionPlaces.get(id);
  captionShownId = id;
  caption.querySelector(".space-caption-count").textContent = `${phaseLabel(place.section.phase)} · ${formatNumber(place.index + 1)} / ${formatNumber(place.section.titles.length)}`;
  caption.querySelector(".space-caption-title").textContent = title.title;
  caption.querySelector(".space-caption-meta").replaceChildren(createMeta(title));
}

function renderTimeline() {
  const panel = panels[TAB_TIMELINE];
  panel.replaceChildren();

  const intro = createElement("p", "panel-intro", t("timelineIntro"));
  const line = createElement("ol", "timeline");
  panel.append(intro, line);

  const ordered = [...TITLES].sort((a, b) => a.inWorldOrder - b.inWorldOrder);
  let mainYear = null;
  let currentMarker = null;
  let rows = null;

  for (const title of ordered) {
    const year = title.inWorldYear;
    const isNumber = typeof year === "number";

    let tag = null;
    if (year === IN_WORLD_MULTIVERSE) tag = TAG_OTHER_UNIVERSE;
    else if (year === IN_WORLD_OUTSIDE_TIME) tag = TAG_OUTSIDE_TIME;
    else if (title.universe) tag = TAG_OTHER_UNIVERSE;

    // A title set a little earlier than the one before it stays in the current year and shows its own year.
    const isSlightlyEarlier = tag === null && isNumber && mainYear !== null && year < mainYear;

    if (tag === null && !isSlightlyEarlier) {
      const markerText = String(year);
      if (rows === null || markerText !== currentMarker) {
        if (isNumber && mainYear !== null && year - mainYear >= JUMP_MIN_YEARS) {
          line.append(createJump(year - mainYear));
        }
        rows = createYearGroup(line, formatYear(year));
        currentMarker = markerText;
      }
      if (isNumber) mainYear = year;
    } else if (rows === null) {
      rows = createYearGroup(line, "");
    }

    rows.append(createTimelineRow(title, tag, tag !== null || isSlightlyEarlier));
  }
}

function createYearGroup(line, markerText) {
  const group = createElement("li", "tl-group");
  if (markerText) {
    const marker = createElement("h3", "tl-marker");
    marker.append(createElement("span", "tl-year", markerText));
    group.append(marker);
  }
  const rows = createElement("ul", "tl-rows");
  group.append(rows);
  line.append(group);
  return rows;
}

function createJump(years) {
  const jump = createElement("li", "tl-jump");
  jump.append(createElement("span", "tl-jump-text", yearsLaterText(years)));
  return jump;
}

function createTimelineRow(title, tag, showsOwnYear) {
  const row = createElement("li", "tl-row");
  row.dataset.id = title.id;
  row.classList.toggle("is-watched", watched.has(title.id));
  if (tag !== null) row.classList.add("is-tagged");

  const open = createElement("button", "tl-open");
  open.type = "button";
  open.addEventListener("click", () => openDetail(title.id));

  const text = createElement("span", "tl-text");
  text.append(createElement("span", "tl-title", title.title));
  const kindText = title.label ? dataText("labels", title.label) : dataText("types", title.type);
  text.append(createElement("span", "tl-sub", `${formatNumber(title.year)} · ${kindText}`));
  if (showsOwnYear) {
    const tagLine = createElement("span", "tl-tags");
    if (tag !== null) tagLine.append(createElement("span", "tag tag-universe", title.universe ? dataText("universes", title.universe) : t(tag)));
    if (typeof title.inWorldYear === "number") tagLine.append(createElement("span", "tl-note", setInText(title.inWorldYear)));
    text.append(tagLine);
  }
  const note = inWorldNote(title);
  if (note) text.append(createElement("span", "tl-note", note));

  open.append(createPoster(title), text);
  row.append(open, createWatchToggle(title, "row-toggle"));
  return row;
}

function renderStory() {
  const panel = panels[TAB_STORY];
  panel.replaceChildren();
  chapterViews = [];

  if (STORY.length === 0) {
    panel.append(createElement("p", "empty", t("storyComingSoon")));
    return;
  }

  panel.append(createElement("p", "panel-intro", t("storyIntro")));
  for (const saga of STORY) {
    const block = createElement("section", "saga-block");
    const header = createElement("header", "saga-block-header");
    header.append(createElement("h2", "saga-title", saga.saga));
    if (saga.tagline) header.append(createElement("p", "saga-tagline", saga.tagline));
    block.append(header);
    for (const chapter of saga.chapters) block.append(createChapter(chapter));
    panel.append(block);
  }
  updateChapterLocks();
}

// Each chapter opens on its first title's backdrop, the chapter title set large over it, like a film's chapter card.
function createChapter(chapter) {
  const article = createElement("article", "chapter");
  article.dataset.phase = chapter.phase;

  const banner = createElement("div", "story-banner");
  const images = IMAGES[chapter.titles[0]];
  if (images && images.backdrop) {
    const backdrop = document.createElement("img");
    backdrop.loading = "lazy";
    backdrop.decoding = "async";
    backdrop.alt = "";
    backdrop.width = 1280;
    backdrop.height = 720;
    backdrop.addEventListener("error", () => { backdrop.hidden = true; });
    backdrop.src = tmdbImageUrl(BACKDROP_SIZE, images.backdrop);
    banner.append(backdrop);
  }

  const header = createElement("header", "chapter-header");
  header.append(createElement("p", "chapter-phase", phaseLabel(chapter.phase)));
  header.append(createElement("h3", "chapter-title", chapter.title));
  if (chapter.threads.length > 0) {
    const threads = createElement("ul", "threads");
    threads.setAttribute("aria-label", t("threads"));
    for (const thread of chapter.threads) threads.append(createElement("li", "badge", thread));
    header.append(threads);
  }
  banner.append(header);
  article.append(banner);

  const titleIds = chapter.titles.filter(id => titlesById.has(id));
  if (titleIds.length > 0) {
    const strip = createElement("ul", "strip");
    strip.setAttribute("aria-label", t("chapterTitles"));
    for (const id of titleIds) strip.append(createStripItem(titlesById.get(id)));
    article.append(strip);
  }

  const textWrap = createElement("div", "chapter-text");
  const body = createElement("div", "chapter-body");
  for (const paragraph of chapter.body) body.append(createElement("p", "", paragraph));
  if (chapter.sources && chapter.sources.length > 0) body.append(createSources(chapter.sources));

  const lock = createElement("div", "chapter-lock");
  const lockPill = createElement("div", "chapter-lock-pill");
  const lockText = createElement("span", "chapter-lock-text");
  const revealButton = createElement("button", "button-reveal", t("reveal"));
  revealButton.type = "button";
  revealButton.addEventListener("click", () => {
    revealedChapters.add(chapter.id);
    updateChapterLocks();
    body.focus();
  });
  body.tabIndex = -1;
  lockPill.append(lockText, revealButton);
  lock.append(lockPill);

  textWrap.append(body, lock);
  article.append(textWrap);

  chapterViews.push({ id: chapter.id, titleIds, wrapper: textWrap, body, lock, lockText });
  return article;
}

function createStripItem(title) {
  const item = createElement("li", "strip-entry");
  const button = createElement("button", "strip-item");
  button.type = "button";
  button.dataset.id = title.id;
  button.title = title.title;
  button.classList.toggle("is-watched", watched.has(title.id));
  button.addEventListener("click", () => openDetail(title.id));
  const check = createElement("span", "strip-check");
  check.append(createIcon(ICON_CHECK));
  button.append(createPoster(title), check);
  item.append(button);
  return item;
}

function updateChapterLocks() {
  for (const view of chapterViews) {
    const unwatched = view.titleIds.filter(id => !watched.has(id)).length;
    const isLocked = unwatched > 0 && !revealedChapters.has(view.id);
    view.wrapper.classList.toggle("is-locked", isLocked);
    view.body.inert = isLocked;
    view.lock.hidden = !isLocked;
    view.lockText.textContent = chapterLockText(unwatched);
  }
}

// Case, accents, spaces and punctuation don't count, so "spiderman" finds Spider-Man.
function searchKey(text) {
  return text.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]/gu, "");
}

function renderSearchResults() {
  const query = searchInputEl.value;
  const key = searchKey(query);
  const found = key === "" ? TITLES : TITLES.filter(title => titleSearchKeys.get(title.id).includes(key));
  searchClearEl.hidden = query === "";
  searchResultsEl.replaceChildren();

  if (found.length === 0) {
    searchResultsEl.append(createElement("p", "empty", noMatchesText(query.trim())));
    return;
  }
  if (key !== "") searchResultsEl.append(createElement("p", "search-count", titleCountText(found.length)));
  const list = createElement("ul", "results");
  for (const title of found) list.append(createSearchResult(title));
  searchResultsEl.append(list);
}

function createSearchResult(title) {
  const row = createElement("li", "result");
  row.dataset.id = title.id;
  row.classList.toggle("is-watched", watched.has(title.id));

  const open = createElement("button", "tl-open");
  open.type = "button";
  open.addEventListener("click", () => openDetail(title.id));
  const text = createElement("span", "tl-text");
  text.append(createElement("span", "tl-title", title.title));
  text.append(createElement("span", "tl-sub", `${formatNumber(title.year)} · ${dataText("types", title.type)} · ${phaseText(title)}`));
  open.append(createPoster(title), text);

  row.append(open, createWatchToggle(title, "row-toggle"));
  return row;
}

// Each title opened gets a history entry, so the back button, the browser's back and a phone's back gesture all return to the title before it.
// depth counts the titles opened since the dialog opened; scrollTop is where the reader was when they left that title.
function openDetail(id) {
  let depth = 1;
  if (detailEl.open && history.state && history.state.detailId) {
    history.replaceState({ ...history.state, scrollTop: detailEl.scrollTop }, "");
    depth = history.state.depth + 1;
  }
  history.pushState({ detailId: id, depth, scrollTop: 0 }, "");
  showDetail(id, 0);
}

function showDetail(id, scrollTop) {
  detailTitleId = id;
  detailRevealed = false;
  renderDetail();
  if (!detailEl.open) detailEl.showModal();
  detailEl.scrollTop = scrollTop;
}

function renderDetail() {
  const title = titlesById.get(detailTitleId);
  const recap = RECAPS[title.id];
  const images = IMAGES[title.id];
  detailEl.replaceChildren();

  const bar = createElement("div", "detail-bar");
  const closeButton = createElement("button", "detail-close");
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", t("close"));
  closeButton.append(createIcon(ICON_CLOSE));
  closeButton.addEventListener("click", () => detailEl.close());
  if (history.state && history.state.depth > 1) {
    const backButton = createElement("button", "detail-close detail-back");
    backButton.type = "button";
    backButton.setAttribute("aria-label", t("back"));
    backButton.append(createIcon(ICON_BACK));
    backButton.addEventListener("click", () => history.back());
    bar.append(backButton);
  }
  bar.append(closeButton);

  const hero = createElement("div", "detail-hero");
  if (images && images.backdrop) {
    const backdrop = document.createElement("img");
    backdrop.decoding = "async";
    backdrop.width = 1280;
    backdrop.height = 720;
    backdrop.alt = "";
    backdrop.addEventListener("error", () => { backdrop.hidden = true; });
    backdrop.src = tmdbImageUrl(BACKDROP_SIZE, images.backdrop);
    hero.append(backdrop);
  }

  const head = createElement("div", "detail-head");
  const info = createElement("div", "detail-info");
  info.append(createElement("p", "detail-eyebrow", `${dataText("sagas", title.saga)} · ${phaseText(title)}`));
  const heading = createElement("h2", "detail-title", title.title);
  heading.id = "detail-title";
  info.append(heading);

  const actions = createElement("div", "detail-actions");
  const toggle = createWatchToggle(title, "detail-toggle");
  toggle.removeAttribute("aria-label"); // Its visible text is the label.
  toggle.append(createElement("span", "label-unwatched", t("markAsWatched")), createElement("span", "label-watched", t("watched")));
  actions.append(toggle);

  head.append(createPoster(title), info, createDetailFacts(title), actions);

  const hook = createElement("p", "detail-hook", recap ? recap.hook : t("hookComingSoon"));
  detailSpoilersEl = createElement("div", "detail-spoilers");

  const content = createElement("div", "detail-content");
  content.append(head, hook, createPrewatchSection(PREWATCH[title.id], title.watchFirst), detailSpoilersEl);

  // Previous and next in release order, in a bar along the bottom. Changing title moves the camera behind the modal to
  // that title, and replaces the history entry: it is a sideways step, not a step deeper.
  const index = TITLES.indexOf(title);
  const neighbours = createElement("nav", "detail-neighbours");
  neighbours.append(createNeighbourButton(TITLES[index - 1], "previousTitle", ICON_BACK), createNeighbourButton(TITLES[index + 1], "nextTitle", ICON_NEXT));
  detailEl.append(bar, hero, content, neighbours);
  // The details take their phase's planet colours, as Story's chapters do; a title outside the phases keeps the accent.
  if (title.phase === null) delete detailEl.dataset.phase;
  else detailEl.dataset.phase = title.phase;
  renderDetailSpoilers();
}

// Both buttons have one shape at every title: an arrow and a word. The neighbour's name is in the label for screen readers.
function createNeighbourButton(title, labelKey, iconPath) {
  const button = createElement("button", `detail-neighbour is-${labelKey}`);
  button.type = "button";
  button.append(createIcon(iconPath), createElement("span", "", t(labelKey)));
  if (!title) {
    button.disabled = true;
    return button;
  }
  button.setAttribute("aria-label", `${t(labelKey)}: ${title.title}`);
  button.addEventListener("click", () => showNeighbour(title.id));
  return button;
}

function showNeighbour(id) {
  history.replaceState({ ...history.state, detailId: id, scrollTop: 0 }, "");
  showDetail(id, 0);
  const top = stopTopFor(id);
  if (top !== null) window.scrollTo(0, top);
}

function createDetailFacts(title) {
  const facts = createElement("dl", "detail-facts");
  const addFact = (label, value) => {
    const item = createElement("div", "fact");
    item.append(createElement("dt", "", label), createElement("dd", "", value));
    facts.append(item);
  };
  addFact(title.type === TYPE_SERIES ? t("premiered") : t("released"), formatDate(title.released));
  if (title.runtime) addFact(t("runtime"), formatRuntime(title.runtime));
  const type = dataText("types", title.type);
  addFact(t("type"), title.label ? `${type} · ${dataText("labels", title.label)}` : type);
  if (title.phase !== null) addFact(t("phase"), formatNumber(title.phase));
  const note = inWorldNote(title);
  const year = formatYear(title.inWorldYear);
  addFact(t("inWorld"), note ? `${year} (${note})` : year);
  return facts;
}

function renderDetailSpoilers() {
  const title = titlesById.get(detailTitleId);
  const recap = RECAPS[title.id];
  const eggs = EASTER_EGGS[title.id];
  detailSpoilersEl.replaceChildren();

  if (!recap && !eggs) {
    detailSpoilersEl.append(createElement("p", "coming-soon", t("spoilersComingSoon")));
    return;
  }

  if (!watched.has(title.id) && !detailRevealed) {
    const lock = createElement("div", "spoiler-lock");
    lock.append(createElement("p", "spoiler-lock-title", t("spoilersAhead")));
    lock.append(createElement("p", "spoiler-lock-text", t("spoilersLockText")));
    const reveal = createElement("button", "button-secondary", t("revealAnyway"));
    reveal.type = "button";
    reveal.addEventListener("click", () => {
      detailRevealed = true;
      renderDetailSpoilers();
      const firstHeading = detailSpoilersEl.querySelector("h3");
      if (firstHeading) firstHeading.focus();
    });
    lock.append(reveal);
    detailSpoilersEl.append(lock);
    return;
  }

  detailSpoilersEl.append(createRecapSection(recap), createCreditsSection(recap));
  if (recap && recap.disputed && recap.disputed.length > 0) detailSpoilersEl.append(createDisputed(recap.disputed));
  detailSpoilersEl.append(createEggsSection(eggs));
}

function createSection(headingText) {
  const section = createElement("section", "detail-section");
  const heading = createElement("h3", "detail-section-title", headingText);
  heading.tabIndex = -1;
  section.append(heading);
  return section;
}

function createSources(urls) {
  const sources = createElement("p", "sources");
  sources.append(createElement("span", "sources-label", t("sources")));
  for (const url of urls) {
    const link = createElement("a", "", new URL(url).hostname.replace(/^www\./, ""));
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    sources.append(link);
  }
  return sources;
}

function createPrewatchSection(prewatch, watchFirst) {
  const section = createSection(t("prewatch"));
  if (!prewatch) {
    section.append(createElement("p", "coming-soon", t("comingSoon")));
    return section;
  }
  for (const paragraph of prewatch.context) section.append(createElement("p", "", paragraph));
  if (watchFirst) {
    section.append(createElement("p", "side-heading", t("watchFirst")));
    const strip = createElement("ul", "strip");
    strip.setAttribute("aria-label", t("watchFirst"));
    for (const id of watchFirst) strip.append(createStripItem(titlesById.get(id)));
    section.append(strip);
  }
  section.append(createSources(prewatch.sources));
  return section;
}

function createRecapSection(recap) {
  const section = createSection(t("recap"));
  if (!recap || !recap.recap) {
    section.append(createElement("p", "coming-soon", t("comingSoon")));
    return section;
  }
  for (const paragraph of recap.recap) section.append(createElement("p", "", paragraph));
  if (recap.sources && recap.sources.length > 0) section.append(createSources(recap.sources));
  return section;
}

function createCreditsSection(recap) {
  const section = createSection(t("postCredits"));
  if (!recap || !recap.credits) {
    section.append(createElement("p", "coming-soon", t("comingSoon")));
    return section;
  }
  if (recap.credits.length === 0) {
    section.append(createElement("p", "muted", t("noPostCredits")));
    return section;
  }
  for (const paragraph of recap.credits) section.append(createElement("p", "", paragraph));
  return section;
}

function createDisputed(points) {
  const callout = createElement("aside", "disputed");
  callout.append(createElement("p", "disputed-label", t("disputed")));
  const list = createElement("ul", "disputed-list");
  for (const point of points) list.append(createElement("li", "", point));
  callout.append(list);
  return callout;
}

function createEggsSection(eggs) {
  const section = createSection(t("easterEggs"));
  if (!eggs) {
    section.append(createElement("p", "coming-soon", t("comingSoon")));
    return section;
  }
  if (eggs.length === 0) {
    section.append(createElement("p", "muted", t("noneListed")));
    return section;
  }
  const list = createElement("ul", "eggs");
  for (const egg of eggs) {
    const item = createElement("li", "egg");
    item.append(createElement("span", "tag", dataText("eggKinds", egg.kind)), createElement("p", "", egg.text));
    if (egg.sources && egg.sources.length > 0) item.append(createSources(egg.sources));
    list.append(item);
  }
  section.append(list);
  return section;
}

detailEl.addEventListener("click", event => {
  if (event.target === detailEl) detailEl.close();
});

// Escape and a phone's back gesture step back one title; at the first one, going back closes the dialog.
detailEl.addEventListener("cancel", event => {
  // Chrome lets a page hold back a close request only once per user action; after that the dialog closes and the close handler unwinds history.
  if (!event.cancelable || !history.state || !history.state.detailId) return;
  event.preventDefault();
  history.back();
});

// Closing leaves every title's history entry behind at once, so the next back leaves the dialog's titles alone.
detailEl.addEventListener("close", () => {
  detailTitleId = null;
  detailSpoilersEl = null;
  if (history.state && history.state.detailId) history.go(-history.state.depth);
});

window.addEventListener("popstate", event => {
  const state = event.state;
  if (state && state.detailId) showDetail(state.detailId, state.scrollTop);
  else if (detailEl.open) detailEl.close();
});

document.addEventListener("keydown", event => {
  if (!detailEl.open || event.target.closest("input, textarea")) return;
  const button = event.key === "ArrowLeft" ? detailEl.querySelector(".is-previousTitle") : event.key === "ArrowRight" ? detailEl.querySelector(".is-nextTitle") : null;
  if (button && !button.disabled) button.click();
});

// A reload starts with the dialog closed, so the entry it reloaded on no longer stands for an open title.
if (history.state && history.state.detailId) history.replaceState(null, "");

document.getElementById("about-open").addEventListener("click", () => aboutEl.showModal());

document.getElementById("search-open").addEventListener("click", () => {
  searchEl.showModal();
  searchInputEl.focus();
});
document.getElementById("search-close").addEventListener("click", () => searchEl.close());
searchEl.addEventListener("click", event => {
  if (event.target === searchEl) searchEl.close();
});
searchInputEl.addEventListener("input", renderSearchResults);
// Safari uses up Escape in a search field, even an empty one, so the dialog never closes; Escape clears first, then closes.
searchInputEl.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  event.preventDefault();
  if (searchInputEl.value === "") {
    searchEl.close();
    return;
  }
  searchInputEl.value = "";
  renderSearchResults();
});
searchClearEl.addEventListener("click", () => {
  searchInputEl.value = "";
  renderSearchResults();
  searchInputEl.focus();
});

aboutEl.addEventListener("click", event => {
  if (event.target === aboutEl) aboutEl.close();
});

for (const button of document.querySelectorAll("[data-language]")) {
  button.setAttribute("aria-pressed", String(button.dataset.language === language));
  button.addEventListener("click", () => selectLanguage(button.dataset.language));
}

function renderStaticText() {
  document.documentElement.lang = language;
  document.title = t("documentTitle");
  document.getElementById("eyebrow-text").textContent = t("eyebrow");
  document.getElementById("about-open").textContent = t("about");
  document.getElementById("language").setAttribute("aria-label", t("language"));
  progressBarEl.setAttribute("aria-label", t("progressLabel"));
  document.getElementById("toolbar").setAttribute("aria-label", t("views"));
  tabsEl.setAttribute("aria-label", t("views"));
  filtersEl.setAttribute("aria-label", t("filterTitles"));
  document.getElementById("search-open").setAttribute("aria-label", t("searchTitles"));
  searchEl.setAttribute("aria-label", t("searchTitles"));
  searchInputEl.placeholder = t("searchTitles");
  searchInputEl.setAttribute("aria-label", t("searchTitles"));
  searchClearEl.setAttribute("aria-label", t("clearSearch"));
  document.getElementById("search-close").setAttribute("aria-label", t("close"));
  document.getElementById("about-close").setAttribute("aria-label", t("close"));
  document.getElementById("about-title").textContent = t("aboutTitle");
  document.getElementById("about-fan").textContent = t("fanProject");
  document.getElementById("about-analytics").textContent = t("analyticsNotice");
  // TMDB requires its notice word for word in English, so the translation goes under it.
  if (language === LANG_MY) document.getElementById("tmdb-notice").after(createElement("p", "", t("tmdbNotice")));
}

// A missing file only leaves its content empty, which shows the "coming soon" states.
function loadScript(src) {
  return new Promise(resolve => {
    const script = document.createElement("script");
    script.src = src;
    script.addEventListener("load", resolve);
    script.addEventListener("error", resolve);
    document.body.append(script);
  });
}

function start() {
  PREWATCH = window.MCU_PREWATCH || {};
  RECAPS = window.MCU_RECAPS || {};
  EASTER_EGGS = window.MCU_EASTER_EGGS || {};
  STORY = window.MCU_STORY || [];
  TITLE_TEXT = window.MCU_TITLE_TEXT || {};
  renderTabs();
  renderFilters();
  renderProgress();
  renderWatch();
  renderTimeline();
  renderStory();
  renderSearchResults();
  selectTab(TAB_WATCH, false);
}

renderStaticText();
Promise.all(CONTENT_SCRIPTS[language].map(loadScript)).then(start);
