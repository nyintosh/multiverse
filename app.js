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

function renderWatch() {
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

function createChapter(chapter) {
  const article = createElement("article", "chapter");

  const header = createElement("header", "chapter-header");
  header.append(createElement("p", "chapter-phase", phaseLabel(chapter.phase)));
  header.append(createElement("h3", "chapter-title", chapter.title));
  if (chapter.threads.length > 0) {
    const threads = createElement("ul", "threads");
    threads.setAttribute("aria-label", t("threads"));
    for (const thread of chapter.threads) threads.append(createElement("li", "badge", thread));
    header.append(threads);
  }
  article.append(header);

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
  detailEl.append(bar, hero, content);
  renderDetailSpoilers();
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
