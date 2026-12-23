(() => {
  const { pollUrl, pollKey } = document.body.dataset;
  if (!pollUrl || !pollKey) return;

  const MAX_PICKS = 3;
  const $ = selector => document.querySelector(selector);
  const format = new Intl.NumberFormat('vi-VN');

  async function request(name, parameters) {
    const response = await fetch(new URL('/rest/v1/rpc/' + name, pollUrl), {
      method: 'POST',
      headers: { apikey: pollKey, 'Content-Type': 'application/json' },
      body: JSON.stringify(parameters),
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) throw new Error('Poll request failed');
    return response.json();
  }

  let voter = null;
  try {
    voter = localStorage.getItem('haniho-project-voter');
    if (!voter) {
      const created = crypto.randomUUID();
      localStorage.setItem('haniho-project-voter', created);
      voter = created;
    }
  } catch {
    voter = null;
  }
  const storageMessage = 'Hãy cho phép trình duyệt lưu dữ liệu để tham gia.';

  /* ── Ballot ── */
  const ballot = $('#ballot');
  const fields = ballot.querySelector('fieldset');
  const inputs = [...ballot.querySelectorAll('input[name="game"]')];
  const voteStatus = $('#vote-status');
  const summary = $('#vote-summary');
  const submitButton = $('#vote-submit');
  const changeButton = $('#vote-change');
  const cancelButton = $('#vote-cancel');
  const resultsButton = $('#vote-results');
  const retryButton = $('#vote-retry');

  let poll = null; // Last state from the server: { voters, games, picks }
  let editing = false;
  let busy = false;
  let showResults = false;

  const chosen = () => inputs.filter(input => input.checked);
  const titleOf = input => input.labels[0].querySelector('.poll-option-name').textContent;

  function acceptState(state) {
    poll = state;
    // Ignore picks for games that are no longer listed.
    poll.picks = inputs.map(input => input.value).filter(id => state.picks.includes(id));
    editing = Boolean(voter) && !poll.picks.length;
    if (poll.picks.length) showResults = true;
  }

  function restorePicks() {
    for (const input of inputs) input.checked = poll.picks.includes(input.value);
  }

  function renderResults() {
    const visible = Boolean(poll) && showResults;
    ballot.classList.toggle('show-results', visible);
    for (const input of inputs) {
      const option = input.labels[0];
      const votes = poll?.games[input.value] ?? 0;
      const share = poll?.voters ? Math.round(votes / poll.voters * 100) : 0;
      option.querySelector('.poll-count').textContent = visible ? `${format.format(votes)} phiếu · ${share}%` : '';
      option.querySelector('.poll-bar').style.setProperty('--share', share + '%');
    }
    if (!visible) {
      summary.textContent = '';
      return;
    }
    const top = Math.max(...inputs.map(input => poll.games[input.value] ?? 0));
    const leaders = inputs.filter(input => top && poll.games[input.value] === top).map(titleOf);
    summary.textContent = leaders.length
      ? `${format.format(poll.voters)} người đã bình chọn. Đang dẫn đầu: ${leaders.join(', ')}.`
      : 'Chưa có bình chọn nào.';
  }

  /** Refreshes everything except the status message. */
  function render() {
    const voted = Boolean(poll?.picks.length);
    const canPick = Boolean(poll) && editing && !busy;
    const count = chosen().length;
    fields.disabled = !canPick;
    for (const input of inputs) input.disabled = !input.checked && count >= MAX_PICKS;
    submitButton.hidden = Boolean(poll) && !editing;
    submitButton.disabled = !canPick || !count;
    submitButton.textContent = voted ? 'Lưu thay đổi' : 'Gửi bình chọn';
    changeButton.hidden = !voted || editing;
    cancelButton.hidden = !voted || !editing;
    cancelButton.disabled = busy;
    resultsButton.hidden = !poll || showResults;
    renderResults();
  }

  function describe() {
    if (!voter) return storageMessage;
    if (editing) return `Đã chọn ${chosen().length}/${MAX_PICKS} game.`;
    return `Bạn đã chọn: ${chosen().map(titleOf).join(', ')}.`;
  }

  async function loadPoll() {
    retryButton.hidden = true;
    voteStatus.textContent = 'Đang tải bình chọn…';
    try {
      acceptState(await request('haniho_poll_state', { voter }));
      restorePicks();
      render();
      voteStatus.textContent = describe();
    } catch {
      voteStatus.textContent = 'Chưa thể tải bình chọn. Vui lòng thử lại.';
      retryButton.hidden = false;
    }
  }

  ballot.addEventListener('change', () => {
    render();
    voteStatus.textContent = describe();
  });

  ballot.addEventListener('submit', async event => {
    event.preventDefault();
    const picks = chosen().map(input => input.value);
    if (!poll || !editing || busy || !picks.length) return;
    busy = true;
    render();
    voteStatus.textContent = 'Đang gửi bình chọn…';
    let saved = false;
    try {
      acceptState(await request('haniho_save_picks', { voter, picks }));
      restorePicks();
      saved = true;
    } catch {
      // The picks stay selected, so the visitor can send them again.
    }
    busy = false;
    render();
    voteStatus.textContent = saved
      ? 'Bình chọn đã được ghi nhận. ' + describe()
      : 'Chưa thể xác nhận bình chọn. Vui lòng thử lại.';
    (saved ? changeButton : submitButton).focus();
  });

  changeButton.addEventListener('click', () => {
    editing = true;
    render();
    voteStatus.textContent = describe();
    chosen()[0].focus();
  });

  cancelButton.addEventListener('click', () => {
    editing = false;
    restorePicks();
    render();
    voteStatus.textContent = describe();
    changeButton.focus();
  });

  resultsButton.addEventListener('click', () => {
    showResults = true;
    render();
  });

  retryButton.addEventListener('click', loadPoll);

  // Browsers may restore old checkbox states on reload; the server decides.
  for (const input of inputs) input.checked = false;
  loadPoll();

  /* ── Suggestions ── */
  const recommendation = $('#recommendation');
  const recommendationFields = recommendation.querySelector('fieldset');
  const recommendationStatus = $('#recommendation-status');
  const details = $('#recommendations');
  const list = $('#recommendation-list');
  const listStatus = $('#list-status');
  const suggestionMessages = {
    added: 'Đề xuất của bạn đã được ghi nhận.',
    exists: 'Game này đã được đề xuất trước đó.',
    limit: 'Bạn đã gửi 5 đề xuất trong 24 giờ qua. Hãy quay lại sau.'
  };

  recommendationFields.disabled = !voter;
  if (!voter) recommendationStatus.textContent = storageMessage;

  let listRequest = 0;
  async function loadRecommendations() {
    const currentRequest = ++listRequest;
    listStatus.textContent = 'Đang tải đề xuất…';
    try {
      const titles = await request('haniho_list_recommendations', {});
      if (currentRequest !== listRequest) return;
      list.replaceChildren(...titles.map(title => {
        const item = document.createElement('li');
        item.textContent = title;
        return item;
      }));
      listStatus.textContent = titles.length ? '' : 'Chưa có đề xuất nào.';
    } catch {
      if (currentRequest === listRequest) {
        listStatus.textContent = 'Chưa thể tải danh sách. Hãy đóng và mở lại để thử lại.';
      }
    }
  }

  details.addEventListener('toggle', () => {
    if (details.open) loadRecommendations();
  });

  recommendation.addEventListener('submit', async event => {
    event.preventDefault();
    const input = recommendation.elements.title;
    const title = input.value.trim();
    if (recommendationFields.disabled) return;
    if (!title) {
      recommendationStatus.textContent = 'Hãy nhập tên game hoặc series.';
      input.focus();
      return;
    }
    recommendationFields.disabled = true;
    recommendationStatus.textContent = 'Đang gửi đề xuất…';
    try {
      const result = await request('haniho_suggest_game', { voter, title });
      if (result !== 'limit') recommendation.reset();
      recommendationStatus.textContent = suggestionMessages[result] ?? suggestionMessages.added;
      if (details.open) loadRecommendations();
    } catch {
      recommendationStatus.textContent = 'Chưa thể xác nhận đề xuất. Vui lòng thử lại.';
    } finally {
      recommendationFields.disabled = false;
    }
  });
})();
