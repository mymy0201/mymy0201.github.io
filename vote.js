(() => {
  const { pollUrl, pollKey } = document.body.dataset;
  if (!pollUrl || !pollKey) return;

  const ballot = document.querySelector('#ballot');
  const recommendation = document.querySelector('#recommendation');
  const voteStatus = document.querySelector('#vote-status');
  const countStatus = document.querySelector('#count-status');
  const counts = ballot.querySelectorAll('[data-choice]');
  const recommendationStatus = document.querySelector('#recommendation-status');
  const details = document.querySelector('#recommendations');
  const list = document.querySelector('#recommendation-list');
  const listStatus = document.querySelector('#list-status');
  const ballotFields = ballot.querySelector('fieldset');
  const recommendationFields = recommendation.querySelector('fieldset');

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

  let countRequest = 0;
  async function loadCounts() {
    const currentRequest = ++countRequest;
    countStatus.textContent = 'Đang tải số lượt bình chọn…';
    try {
      const totals = await request('haniho_vote_counts', {});
      if (currentRequest !== countRequest) return;
      const format = new Intl.NumberFormat('vi-VN');
      for (const count of counts) {
        count.textContent = format.format(totals[count.dataset.choice] ?? 0) + ' phiếu';
      }
      countStatus.textContent = '';
    } catch {
      if (currentRequest !== countRequest) return;
      for (const count of counts) count.textContent = '';
      countStatus.textContent = 'Chưa thể tải số lượt bình chọn.';
    }
  }

  loadCounts();

  let voter;
  try {
    voter = localStorage.getItem('haniho-project-voter');
    if (!voter) {
      voter = crypto.randomUUID();
      localStorage.setItem('haniho-project-voter', voter);
    }
    ballotFields.disabled = false;
    recommendationFields.disabled = false;
    voteStatus.textContent = 'Mỗi trình duyệt có một lượt bình chọn.';
  } catch {
    voteStatus.textContent = 'Hãy cho phép trình duyệt lưu dữ liệu để tham gia.';
    recommendationStatus.textContent = voteStatus.textContent;
  }

  ballot.addEventListener('submit', async event => {
    event.preventDefault();
    const choice = ballot.elements.series.value;
    if (ballotFields.disabled || !choice) return;
    ballotFields.disabled = true;
    voteStatus.textContent = 'Đang gửi bình chọn…';
    try {
      const savedChoice = await request('haniho_cast_vote', { voter, choice });
      ballot.elements.series.value = savedChoice;
      const selected = ballot.querySelector('input:checked');
      voteStatus.textContent = 'Bình chọn của bạn đã được ghi nhận. ' +
        selected.labels[0].querySelector('.poll-option-name').textContent;
      loadCounts();
    } catch {
      ballotFields.disabled = false;
      voteStatus.textContent = 'Chưa thể xác nhận bình chọn. Vui lòng thử lại.';
    }
  });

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
      await request('haniho_add_recommendation', { voter, title });
      recommendation.reset();
      recommendationStatus.textContent = 'Đề xuất của bạn đã được ghi nhận.';
      if (details.open) loadRecommendations();
    } catch {
      recommendationStatus.textContent = 'Chưa thể xác nhận đề xuất. Vui lòng thử lại.';
    } finally {
      recommendationFields.disabled = false;
    }
  });
})();
