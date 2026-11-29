(() => {
  const counter = document.querySelector('[data-page-views]');
  if (!counter || !['https:', 'http:'].includes(location.protocol)) return;

  const page = counter.dataset.pageViews;
  const cacheKey = 'haniho-page-views:' + page;
  const cacheDuration = 30 * 60 * 1000;
  const endpoint = 'https://xwbgwgvskbkinepyhfxw.supabase.co/rest/v1/rpc/haniho_record_page_view';
  const publishableKey = 'sb_publishable_6VclFtfIUrD-cmwTacJobg_EwQ86fSu';

  function display(total) {
    counter.textContent = new Intl.NumberFormat('vi-VN').format(total) + ' lượt xem';
    counter.hidden = false;
  }

  async function recordView() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey));
      if (cached && Number.isSafeInteger(cached.total) &&
          cached.expires > Date.now()) {
        display(cached.total);
        return;
      }
    } catch {
      // The counter still works when browser storage is unavailable.
    }

    let total;
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { apikey: publishableKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ page }),
        signal: AbortSignal.timeout(8000)
      });
      if (!response.ok) return;
      total = await response.json();
      if (!Number.isSafeInteger(total) || total < 1) return;
    } catch {
      return;
    }

    display(total);
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({
        total,
        expires: Date.now() + cacheDuration
      }));
    } catch {
      // Displaying the count does not depend on caching it.
    }
  }

  if (document.prerendering) {
    document.addEventListener('prerenderingchange', recordView, { once: true });
  } else {
    recordView();
  }
})();
