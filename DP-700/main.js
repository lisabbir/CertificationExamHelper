const state = {
  sections: [],
  flat: [],
  reviewed: new Set(JSON.parse(localStorage.getItem('reviewed-questions') || '[]')),
  currentSection: 0,
  currentQuestion: 0,
  lastMainView: 'sections',
  filter: { active: false, matches: [], matchIndex: 0 },
};

const stripEl = document.createElement('div');
function stripHtml(html) {
  stripEl.innerHTML = html || '';
  return stripEl.textContent || '';
}

function postKey(post, idx) {
  return post.Url || (post.Title + '#' + idx);
}

function saveReviewed() {
  localStorage.setItem('reviewed-questions', JSON.stringify(Array.from(state.reviewed)));
}

function fixImagePaths(container) {
  container.querySelectorAll('img').forEach(img => {
    const src = img.getAttribute('src');
    if (src && !/^(https?:)?\/\//i.test(src) && !src.startsWith('data/')) {
      img.setAttribute('src', 'data/' + src);
    }
  });
}

function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
}

function toggleTheme() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const current = document.documentElement.getAttribute('data-theme') || (prefersDark ? 'dark' : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

// Groups the flat post list into sections keyed by Topic, ordering questions within
// each section by QuestionNumber. Array.prototype.sort is stable in all evergreen
// browsers, so series questions that share a QuestionNumber (e.g. repeated Q3 variants)
// keep their original relative order instead of shuffling.
function buildSections(posts) {
  const sorted = posts
    .map((post, idx) => ({ post, idx }))
    .sort((a, b) => {
      const ta = a.post.Topic ?? Number.MAX_SAFE_INTEGER, tb = b.post.Topic ?? Number.MAX_SAFE_INTEGER;
      if (ta !== tb) return ta - tb;
      const na = a.post.QuestionNumber ?? Number.MAX_SAFE_INTEGER, nb = b.post.QuestionNumber ?? Number.MAX_SAFE_INTEGER;
      return na - nb;
    });

  const byTopic = new Map();
  sorted.forEach(({ post, idx }) => {
    const topicKey = post.Topic ?? 'none';
    if (!byTopic.has(topicKey)) byTopic.set(topicKey, { topic: post.Topic, label: post.Topic ? ('Topic ' + post.Topic) : 'General', questions: [] });
    byTopic.get(topicKey).questions.push({ post, key: postKey(post, idx) });
  });

  return Array.from(byTopic.values());
}

function buildFlatList() {
  const out = [];
  state.sections.forEach((section, sectionIdx) => {
    section.questions.forEach((q, questionIdx) => {
      out.push({ post: q.post, key: q.key, sectionIdx, questionIdx });
    });
  });
  return out;
}

function buildQuestionCard(post, key) {
  const card = document.createElement('article');
  card.className = 'card';

  const head = document.createElement('div');
  head.className = 'card-head';

  const badges = document.createElement('div');
  badges.className = 'badges';
  [post.ExamCode, post.Topic ? ('Topic ' + post.Topic) : null, post.QuestionNumber ? ('Q' + post.QuestionNumber) : null]
    .filter(Boolean)
    .forEach(text => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = text;
      badges.appendChild(badge);
    });
  head.appendChild(badges);

  const reviewBtn = document.createElement('button');
  reviewBtn.className = 'review-btn' + (state.reviewed.has(key) ? ' reviewed' : '');
  reviewBtn.title = 'Mark as reviewed';
  reviewBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" class="icon"><path d="M12 17.3l-5.4 3 1-6-4.4-4.1 6-.9L12 3.5l2.8 5.8 6 .9-4.4 4.1 1 6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  reviewBtn.addEventListener('click', () => {
    if (state.reviewed.has(key)) state.reviewed.delete(key); else state.reviewed.add(key);
    saveReviewed();
    reviewBtn.classList.toggle('reviewed');
    renderSectionGrid();
  });
  head.appendChild(reviewBtn);
  card.appendChild(head);

  if (post.Title) {
    const title = document.createElement('h2');
    title.className = 'card-title';
    title.textContent = post.Title;
    card.appendChild(title);
  }

  const question = document.createElement('div');
  question.className = 'question-text';
  question.innerHTML = post.QuestionText || '';
  fixImagePaths(question);
  card.appendChild(question);

  if (post.Options && post.Options.length) {
    const options = document.createElement('ul');
    options.className = 'options';
    post.Options.forEach(o => {
      const li = document.createElement('li');
      li.textContent = o;
      options.appendChild(li);
    });
    card.appendChild(options);
  }

  const revealBtn = document.createElement('button');
  revealBtn.className = 'btn btn-primary reveal-btn';
  revealBtn.textContent = 'Show Answer';

  const answer = document.createElement('div');
  answer.className = 'answer';

  if (post.SuggestedAnswer) {
    const answerLine = document.createElement('div');
    answerLine.className = 'answer-line';
    answerLine.innerHTML = '<span class="answer-label">Suggested Answer</span><span class="answer-value">' + post.SuggestedAnswer + '</span>';
    answer.appendChild(answerLine);
  }

  if (post.ExplanationHtml) {
    const explanation = document.createElement('div');
    explanation.className = 'explanation';
    explanation.innerHTML = post.ExplanationHtml;
    fixImagePaths(explanation);
    answer.appendChild(explanation);
  }

  if (!post.SuggestedAnswer && !post.ExplanationHtml) {
    const none = document.createElement('div');
    none.className = 'muted';
    none.textContent = 'No suggested answer available for this question.';
    answer.appendChild(none);
  }

  revealBtn.addEventListener('click', () => {
    const isOpen = answer.classList.toggle('open');
    revealBtn.textContent = isOpen ? 'Hide Answer' : 'Show Answer';
  });

  card.appendChild(revealBtn);
  card.appendChild(answer);

  if (post.Url) {
    const link = document.createElement('a');
    link.className = 'source-link';
    link.href = post.Url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'View original discussion ->';
    card.appendChild(link);
  }

  return card;
}

function renderSectionGrid() {
  const grid = document.getElementById('section-grid');
  grid.innerHTML = '';
  state.sections.forEach((section, idx) => {
    const card = document.createElement('button');
    card.className = 'section-card';
    card.type = 'button';
    const reviewedCount = section.questions.filter(q => state.reviewed.has(q.key)).length;
    card.innerHTML = '<span class="exam-code">' + section.label + '</span>' +
      '<span class="exam-count">' + section.questions.length + ' question' + (section.questions.length === 1 ? '' : 's') + '</span>' +
      (reviewedCount ? '<span class="exam-count">' + reviewedCount + ' reviewed</span>' : '');
    card.addEventListener('click', () => openSection(idx, 0));
    grid.appendChild(card);
  });
}

function renderSectionTabs() {
  const tabs = document.getElementById('section-tabs');
  tabs.innerHTML = '';
  state.sections.forEach((section, idx) => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'tab-pill' + (idx === state.currentSection ? ' active' : '');
    pill.textContent = section.label;
    pill.addEventListener('click', () => openSection(idx, 0));
    tabs.appendChild(pill);
  });
}

function renderQuestionJump() {
  const wrap = document.getElementById('question-jump-wrap');
  wrap.hidden = state.filter.active;
  if (state.filter.active) return;

  const select = document.getElementById('question-jump');
  const section = state.sections[state.currentSection];
  const numberCounts = {};
  section.questions.forEach(q => {
    const n = q.post.QuestionNumber;
    if (n) numberCounts[n] = (numberCounts[n] || 0) + 1;
  });

  select.innerHTML = '';
  section.questions.forEach((q, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    const num = q.post.QuestionNumber;
    opt.textContent = num ? ('Q' + num + (numberCounts[num] > 1 ? ' (#' + (idx + 1) + ')' : '')) : ('#' + (idx + 1));
    select.appendChild(opt);
  });
  select.value = state.currentQuestion;
}

function renderQuestion() {
  const section = state.sections[state.currentSection];
  const { post, key } = section.questions[state.currentQuestion];

  const wrap = document.getElementById('question-card-wrap');
  wrap.innerHTML = '';
  wrap.appendChild(buildQuestionCard(post, key));

  const posEl = document.getElementById('question-position');
  if (state.filter.active) {
    posEl.textContent = 'Match ' + (state.filter.matchIndex + 1) + ' of ' + state.filter.matches.length +
      ' (filtered) · ' + section.label + (post.QuestionNumber ? (' Q' + post.QuestionNumber) : '');
  } else {
    posEl.textContent = 'Question ' + (state.currentQuestion + 1) + ' of ' + section.questions.length +
      ' · Section ' + (state.currentSection + 1) + ' of ' + state.sections.length;
  }

  let isFirst, isLast;
  if (state.filter.active) {
    isFirst = state.filter.matchIndex === 0;
    isLast = state.filter.matchIndex === state.filter.matches.length - 1;
  } else {
    isFirst = state.currentSection === 0 && state.currentQuestion === 0;
    isLast = state.currentSection === state.sections.length - 1 && state.currentQuestion === section.questions.length - 1;
  }
  document.getElementById('prev-btn').disabled = isFirst;
  document.getElementById('next-btn').disabled = isLast;
  document.getElementById('next-btn').textContent = isLast ? (state.filter.active ? 'Last match' : 'Finished') : 'Next →';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Re-renders tabs/jump-dropdown/card for whichever section+question is current, without
// touching filter state - shared by both filtered and unfiltered navigation paths.
function navigateTo(sectionIdx, questionIdx) {
  state.currentSection = sectionIdx;
  state.currentQuestion = questionIdx;
  renderSectionTabs();
  renderQuestionJump();
  renderQuestion();
}

function clearFilterState() {
  state.filter.active = false;
  state.filter.matches = [];
  state.filter.matchIndex = 0;
  document.getElementById('search-clear').hidden = true;
}

function setSectionsViewVisible() {
  document.getElementById('question-view').hidden = true;
  document.getElementById('all-sections-btn').hidden = true;
  document.getElementById('sections-view').hidden = false;
}

function setQuestionViewVisible() {
  document.getElementById('sections-view').hidden = true;
  document.getElementById('question-view').hidden = false;
  document.getElementById('all-sections-btn').hidden = false;
}

// Used for explicit navigation (section card/tab, jump dropdown, search result click) -
// always leaves any active search filter behind since the user picked a specific target.
function openSection(sectionIdx, questionIdx) {
  clearFilterState();
  state.lastMainView = 'question';
  setQuestionViewVisible();
  navigateTo(sectionIdx, questionIdx);
}

function showSections() {
  clearFilterState();
  state.lastMainView = 'sections';
  setSectionsViewVisible();
  renderSectionGrid();
}

function goNext() {
  if (state.filter.active) {
    if (state.filter.matchIndex + 1 < state.filter.matches.length) {
      state.filter.matchIndex += 1;
      const m = state.filter.matches[state.filter.matchIndex];
      navigateTo(m.sectionIdx, m.questionIdx);
    }
    return;
  }
  const section = state.sections[state.currentSection];
  if (state.currentQuestion + 1 < section.questions.length) {
    navigateTo(state.currentSection, state.currentQuestion + 1);
  } else if (state.currentSection + 1 < state.sections.length) {
    navigateTo(state.currentSection + 1, 0);
  }
}

function goPrev() {
  if (state.filter.active) {
    if (state.filter.matchIndex > 0) {
      state.filter.matchIndex -= 1;
      const m = state.filter.matches[state.filter.matchIndex];
      navigateTo(m.sectionIdx, m.questionIdx);
    }
    return;
  }
  if (state.currentQuestion > 0) {
    navigateTo(state.currentSection, state.currentQuestion - 1);
  } else if (state.currentSection > 0) {
    navigateTo(state.currentSection - 1, state.sections[state.currentSection - 1].questions.length - 1);
  }
}

function computeMatches(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return state.flat.filter(item => {
    const haystack = ((item.post.Title || '') + ' ' + stripHtml(item.post.QuestionText || '')).toLowerCase();
    return haystack.includes(q);
  });
}

function buildSnippet(text, q) {
  const idx = text.toLowerCase().indexOf(q);
  if (idx === -1) return text.slice(0, 140);
  const start = Math.max(0, idx - 50);
  const end = Math.min(text.length, idx + q.length + 90);
  return (start > 0 ? '… ' : '') + text.slice(start, end).trim() + (end < text.length ? ' …' : '');
}

// Restores whichever main view (section grid or question viewer) was showing before the
// search panel took over - used by Escape/outside-click, which close the panel without
// disturbing an in-progress filtered browsing session.
function restoreMainViewOnly() {
  if (state.lastMainView === 'question') setQuestionViewVisible(); else setSectionsViewVisible();
}

function hideSearchPanel() {
  document.getElementById('search-results-panel').hidden = true;
}

function renderSearchPanel(query) {
  const matches = computeMatches(query);
  document.getElementById('search-apply').disabled = matches.length === 0;

  if (!query.trim()) {
    hideSearchPanel();
    restoreMainViewOnly();
    return;
  }

  const panel = document.getElementById('search-results-panel');
  panel.innerHTML = '';

  const summary = document.createElement('div');
  summary.className = 'search-summary';
  summary.textContent = matches.length + ' match' + (matches.length === 1 ? '' : 'es') + ' found';
  panel.appendChild(summary);

  if (matches.length === 0) {
    const none = document.createElement('div');
    none.className = 'muted';
    none.textContent = 'No questions match your search.';
    panel.appendChild(none);
  } else {
    const q = query.trim().toLowerCase();
    const list = document.createElement('div');
    list.className = 'search-result-list';
    matches.forEach(item => {
      const section = state.sections[item.sectionIdx];
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'search-result-item';

      const title = document.createElement('div');
      title.className = 'search-result-title';
      title.textContent = item.post.Title || (section.label + ' Q' + (item.post.QuestionNumber || (item.questionIdx + 1)));

      const meta = document.createElement('div');
      meta.className = 'search-result-meta';
      meta.textContent = section.label + (item.post.QuestionNumber ? (' · Q' + item.post.QuestionNumber) : '');

      const snippet = document.createElement('div');
      snippet.className = 'search-result-snippet';
      snippet.textContent = buildSnippet(stripHtml(item.post.QuestionText || ''), q);

      row.appendChild(title);
      row.appendChild(meta);
      row.appendChild(snippet);
      row.addEventListener('click', () => {
        openSection(item.sectionIdx, item.questionIdx);
        hideSearchPanel();
      });
      list.appendChild(row);
    });
    panel.appendChild(list);
  }

  panel.hidden = false;
  document.getElementById('sections-view').hidden = true;
  document.getElementById('question-view').hidden = true;
  document.getElementById('all-sections-btn').hidden = true;
}

function onApplyClick() {
  const query = document.getElementById('search-input').value;
  const matches = computeMatches(query);
  if (!matches.length) return;

  state.filter.active = true;
  state.filter.matches = matches;
  state.filter.matchIndex = 0;
  document.getElementById('search-clear').hidden = false;

  hideSearchPanel();
  state.lastMainView = 'question';
  setQuestionViewVisible();
  navigateTo(matches[0].sectionIdx, matches[0].questionIdx);
}

function onClearClick() {
  clearFilterState();
  document.getElementById('search-input').value = '';
  document.getElementById('search-apply').disabled = true;
  hideSearchPanel();
  restoreMainViewOnly();
  renderQuestionJump();
  renderQuestion();
}

function init() {
  initTheme();

  const posts = Array.isArray(window.QUESTION_DATA) ? window.QUESTION_DATA : [];
  state.sections = buildSections(posts);
  state.flat = buildFlatList();

  document.getElementById('empty-state').hidden = posts.length > 0;
  document.getElementById('sections-view').hidden = posts.length === 0;

  if (posts.length > 0) renderSectionGrid();

  document.getElementById('all-sections-btn').addEventListener('click', showSections);
  document.getElementById('prev-btn').addEventListener('click', goPrev);
  document.getElementById('next-btn').addEventListener('click', goNext);
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  document.getElementById('question-jump').addEventListener('change', e => openSection(state.currentSection, parseInt(e.target.value, 10)));

  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', e => renderSearchPanel(e.target.value));
  searchInput.addEventListener('focus', e => { if (e.target.value.trim()) renderSearchPanel(e.target.value); });
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !document.getElementById('search-apply').disabled) onApplyClick();
    if (e.key === 'Escape') { hideSearchPanel(); restoreMainViewOnly(); e.target.blur(); }
  });
  document.getElementById('search-apply').addEventListener('click', onApplyClick);
  document.getElementById('search-clear').addEventListener('click', onClearClick);
  document.addEventListener('click', e => {
    const panel = document.getElementById('search-results-panel');
    if (panel.hidden) return;
    const bar = document.getElementById('search-bar');
    if (!bar.contains(e.target) && !panel.contains(e.target)) {
      hideSearchPanel();
      restoreMainViewOnly();
    }
  });
}

init();