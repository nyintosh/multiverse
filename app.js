"use strict";

const TITLES = window.MCU_TITLES || [];
const IMAGES = window.MCU_IMAGES || {};
const RECAPS = window.MCU_RECAPS || {};
const EASTER_EGGS = window.MCU_EASTER_EGGS || {};
const STORY = window.MCU_STORY || [];

const STORAGE_KEY_WATCHED = "multiverse-watched";

const TAB_WATCH = "watch";
const TAB_TIMELINE = "timeline";
const TAB_STORY = "story";
const TABS = [
  { id: TAB_WATCH, label: "Watch" },
  { id: TAB_TIMELINE, label: "Timeline" },
  { id: TAB_STORY, label: "Story" },
];

const TYPE_FILM = "Film";
const TYPE_SERIES = "Series";

const FILTER_ALL = "All";
const FILTER_FILMS = "Films";
const FILTER_SERIES = "Series";
const FILTER_UNWATCHED = "Unwatched";
const FILTERS = [FILTER_ALL, FILTER_FILMS, FILTER_SERIES, FILTER_UNWATCHED];

const IN_WORLD_MULTIVERSE = "Multiverse";
const IN_WORLD_OUTSIDE_TIME = "Outside time";
const TAG_OTHER_UNIVERSE = "Other universe";
const TAG_OUTSIDE_TIME = "Outside time";
// A gap this large between neighbouring years gets a jump marker.
const JUMP_MIN_YEARS = 5;
// A year this far behind the main line means the title is set in another universe.

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/";
const POSTER_SIZE = "w342";
const BACKDROP_SIZE = "w1280";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const SVG_NS = "http://www.w3.org/2000/svg";
const ICON_CHECK = "M5 12.5l4.5 4.5L19 7.5";
const ICON_CLOSE = "M6 6l12 12M18 6L6 18";

const titlesById = new Map(TITLES.map(title => [title.id, title]));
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
  if (text !== undefined) element.textContent = text;
  return element;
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
    img.alt = `${title.title} poster`;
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
  button.setAttribute("aria-label", `Watched: ${title.title}`);
  button.append(createIcon(ICON_CHECK));
  button.addEventListener("click", () => setWatched(title.id, !watched.has(title.id)));
  return button;
}

function createMeta(title) {
  const meta = createElement("span", "meta");
  meta.append(createElement("span", "meta-year", String(title.year)));
  meta.append(createElement("span", "badge", title.type));
  if (title.label) meta.append(createElement("span", "badge badge-label", title.label));
  return meta;
}

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

function formatRuntime(minutes) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`;
}

function phaseText(title) {
  return title.phase === null ? title.label : `Phase ${title.phase}`;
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
  progressCountEl.textContent = `${count} of ${total} watched`;
  progressPercentEl.textContent = `${percent}%`;
  progressFillEl.style.transform = `scaleX(${total === 0 ? 0 : count / total})`;
  progressBarEl.setAttribute("aria-valuemax", String(total));
  progressBarEl.setAttribute("aria-valuenow", String(count));
  progressBarEl.setAttribute("aria-valuetext", `${count} of ${total} watched`);
}

function renderTabs() {
  for (const tab of TABS) {
    const button = createElement("button", "tab", tab.label);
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
  for (const name of FILTERS) {
    const button = createElement("button", "chip", name);
    button.type = "button";
    button.dataset.filter = name;
    button.setAttribute("aria-pressed", String(name === activeFilter));
    button.addEventListener("click", () => {
      activeFilter = name;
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

function renderWatch() {
  const panel = panels[TAB_WATCH];
  panel.replaceChildren();
  sectionCounters = [];

  if (TITLES.length === 0) {
    panel.append(createElement("p", "empty", "Couldn't load the title list (data/titles.js)."));
    return;
  }

  let lastSaga = null;
  let shownCount = 0;
  for (const section of watchSections) {
    const shown = section.titles.filter(isShownByFilter);
    if (shown.length === 0) continue;

    if (section.saga !== lastSaga) {
      panel.append(createElement("h2", "saga-heading", section.saga));
      lastSaga = section.saga;
    }

    const block = createElement("section", "phase-section");
    const header = createElement("header", "phase-header");
    header.append(createElement("h3", "phase-title", `Phase ${section.phase}`));
    const firstYear = section.titles[0].year;
    const lastYear = section.titles[section.titles.length - 1].year;
    header.append(createElement("p", "phase-years", firstYear === lastYear ? String(firstYear) : `${firstYear}–${lastYear}`));
    const counter = createElement("p", "phase-count");
    header.append(counter);
    sectionCounters.push({ element: counter, titles: section.titles });

    const grid = createElement("ul", "grid");
    for (const title of shown) grid.append(createCard(title));

    block.append(header, grid);
    panel.append(block);
    shownCount += shown.length;
  }

  if (shownCount === 0) {
    panel.append(createElement("p", "empty", activeFilter === FILTER_UNWATCHED ? "You're all caught up." : "Nothing here."));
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
    counter.element.textContent = `${count} of ${counter.titles.length} watched`;
    counter.element.classList.toggle("is-complete", count === counter.titles.length);
  }
}

function renderTimeline() {
  const panel = panels[TAB_TIMELINE];
  panel.replaceChildren();

  const intro = createElement("p", "panel-intro", "Every title in story order, by the year it's set in.");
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
        rows = createYearGroup(line, markerText);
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
  jump.append(createElement("span", "tl-jump-text", `${years} years later`));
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
  text.append(createElement("span", "tl-sub", `${title.year} · ${title.label || title.type}`));
  if (showsOwnYear) {
    const tagLine = createElement("span", "tl-tags");
    if (tag !== null) tagLine.append(createElement("span", "tag tag-universe", title.universe || tag));
    if (typeof title.inWorldYear === "number") tagLine.append(createElement("span", "tl-note", `Set in ${title.inWorldYear}`));
    text.append(tagLine);
  }
  if (title.inWorldNote) text.append(createElement("span", "tl-note", title.inWorldNote));

  open.append(createPoster(title), text);
  row.append(open, createWatchToggle(title, "row-toggle"));
  return row;
}

function renderStory() {
  const panel = panels[TAB_STORY];
  panel.replaceChildren();
  chapterViews = [];

  if (STORY.length === 0) {
    panel.append(createElement("p", "empty", "The story is coming soon."));
    return;
  }

  panel.append(createElement("p", "panel-intro", "The whole MCU as one story. Chapters you haven't fully watched stay blurred."));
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
  header.append(createElement("p", "chapter-phase", `Phase ${chapter.phase}`));
  header.append(createElement("h3", "chapter-title", chapter.title));
  if (chapter.threads.length > 0) {
    const threads = createElement("ul", "threads");
    threads.setAttribute("aria-label", "Threads");
    for (const thread of chapter.threads) threads.append(createElement("li", "badge", thread));
    header.append(threads);
  }
  article.append(header);

  const titleIds = chapter.titles.filter(id => titlesById.has(id));
  if (titleIds.length > 0) {
    const strip = createElement("ul", "strip");
    strip.setAttribute("aria-label", "Titles in this chapter");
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
  const revealButton = createElement("button", "button-reveal", "Reveal");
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
    view.lockText.textContent = `Contains spoilers for ${unwatched} unwatched ${unwatched === 1 ? "title" : "titles"}`;
  }
}

function openDetail(id) {
  detailTitleId = id;
  detailRevealed = false;
  renderDetail();
  if (!detailEl.open) detailEl.showModal();
  detailEl.scrollTop = 0;
}

function renderDetail() {
  const title = titlesById.get(detailTitleId);
  const recap = RECAPS[title.id];
  const images = IMAGES[title.id];
  detailEl.replaceChildren();

  const bar = createElement("div", "detail-bar");
  const closeButton = createElement("button", "detail-close");
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Close");
  closeButton.append(createIcon(ICON_CLOSE));
  closeButton.addEventListener("click", () => detailEl.close());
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
  info.append(createElement("p", "detail-eyebrow", `${title.saga} · ${phaseText(title)}`));
  const heading = createElement("h2", "detail-title", title.title);
  heading.id = "detail-title";
  info.append(heading);

  const actions = createElement("div", "detail-actions");
  const toggle = createWatchToggle(title, "detail-toggle");
  toggle.append(createElement("span", "label-unwatched", "Mark as watched"), createElement("span", "label-watched", "Watched"));
  actions.append(toggle);

  head.append(createPoster(title), info, createDetailFacts(title), actions);

  const hook = createElement("p", "detail-hook", recap ? recap.hook : "Spoiler-free intro coming soon.");
  detailSpoilersEl = createElement("div", "detail-spoilers");

  const content = createElement("div", "detail-content");
  content.append(head, hook, detailSpoilersEl);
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
  addFact(title.type === TYPE_SERIES ? "Premiered" : "Released", formatDate(title.released));
  if (title.runtime) addFact("Runtime", formatRuntime(title.runtime));
  addFact("Type", title.label ? `${title.type} · ${title.label}` : title.type);
  if (title.phase !== null) addFact("Phase", String(title.phase));
  addFact("In-world", title.inWorldNote ? `${title.inWorldYear} (${title.inWorldNote})` : String(title.inWorldYear));
  return facts;
}

function renderDetailSpoilers() {
  const title = titlesById.get(detailTitleId);
  const recap = RECAPS[title.id];
  const eggs = EASTER_EGGS[title.id];
  detailSpoilersEl.replaceChildren();

  if (!recap && !eggs) {
    detailSpoilersEl.append(createElement("p", "coming-soon", "Recap, post-credits and easter eggs: coming soon."));
    return;
  }

  if (!watched.has(title.id) && !detailRevealed) {
    const lock = createElement("div", "spoiler-lock");
    lock.append(createElement("p", "spoiler-lock-title", "Spoilers ahead"));
    lock.append(createElement("p", "spoiler-lock-text", "The recap, post-credits scenes and easter eggs unlock once you mark this as watched."));
    const reveal = createElement("button", "button-secondary", "Reveal anyway");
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
  sources.append(createElement("span", "sources-label", "Sources"));
  for (const url of urls) {
    const link = createElement("a", "", new URL(url).hostname.replace(/^www\./, ""));
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    sources.append(link);
  }
  return sources;
}

function createRecapSection(recap) {
  const section = createSection("Recap");
  if (!recap || !recap.recap) {
    section.append(createElement("p", "coming-soon", "Coming soon."));
    return section;
  }
  for (const paragraph of recap.recap) section.append(createElement("p", "", paragraph));
  if (recap.sources && recap.sources.length > 0) section.append(createSources(recap.sources));
  return section;
}

function createCreditsSection(recap) {
  const section = createSection("Post-credits");
  if (!recap || !recap.credits) {
    section.append(createElement("p", "coming-soon", "Coming soon."));
    return section;
  }
  if (recap.credits.length === 0) {
    section.append(createElement("p", "muted", "No post-credits scenes."));
    return section;
  }
  for (const paragraph of recap.credits) section.append(createElement("p", "", paragraph));
  return section;
}

function createDisputed(points) {
  const callout = createElement("aside", "disputed");
  callout.append(createElement("p", "disputed-label", "Disputed"));
  const list = createElement("ul", "disputed-list");
  for (const point of points) list.append(createElement("li", "", point));
  callout.append(list);
  return callout;
}

function createEggsSection(eggs) {
  const section = createSection("Easter eggs");
  if (!eggs) {
    section.append(createElement("p", "coming-soon", "Coming soon."));
    return section;
  }
  if (eggs.length === 0) {
    section.append(createElement("p", "muted", "None listed yet."));
    return section;
  }
  const list = createElement("ul", "eggs");
  for (const egg of eggs) {
    const item = createElement("li", "egg");
    item.append(createElement("span", "tag", egg.kind), createElement("p", "", egg.text));
    if (egg.sources && egg.sources.length > 0) item.append(createSources(egg.sources));
    list.append(item);
  }
  section.append(list);
  return section;
}

detailEl.addEventListener("click", event => {
  if (event.target === detailEl) detailEl.close();
});

detailEl.addEventListener("close", () => {
  detailTitleId = null;
  detailSpoilersEl = null;
});

document.getElementById("about-open").addEventListener("click", () => aboutEl.showModal());

aboutEl.addEventListener("click", event => {
  if (event.target === aboutEl) aboutEl.close();
});

renderTabs();
renderFilters();
renderProgress();
renderWatch();
renderTimeline();
renderStory();
selectTab(TAB_WATCH, false);
