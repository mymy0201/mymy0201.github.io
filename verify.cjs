const fs = require('fs');
const vm = require('vm');
const assert = require('assert/strict');
const { renderAll } = require('./build.cjs');
// Pages must match what build.cjs generates from projects.js.
for (const [file, html] of renderAll()) {
  assert(fs.existsSync(file) && fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n') === html, file + ' is out of date. Run: node build.cjs');
}
class Element {
  constructor(tag) { this.tag = tag; this.children = []; }
  append(...nodes) { this.children.push(...nodes); }
  replaceChildren(...nodes) { this.children = nodes; }
  setAttribute(key, value) { this[key] = value; }
  addEventListener(type, handler) { (this.events ||= {})[type] = handler; }
  showModal() { this.open = true; }
  close() { this.open = false; }
}
const flatten = node => [node, ...node.children.flatMap(flatten)];
function render(id, search = '') {
  const roots = id ? { 'main': new Element('main'), '#project-list': new Element('div'), '#download-list': new Element('div'), '#project-guide-content': new Element('div'), '#screenshot-list': new Element('div'), '#image-viewer': new Element('dialog'), '#viewer-image': new Element('img'), '#viewer-caption': new Element('p'), '#viewer-count': new Element('span'), '#viewer-close': new Element('button'), '#viewer-prev': new Element('button'), '#viewer-next': new Element('button') } : { '#banners': new Element('main'), '#catalog-controls': new Element('section'), '#latest-updates': new Element('section'), '#catalog-pages': new Element('nav'), '#upcoming': new Element('section') };
  const location = { search, pathname: '/', hash: '' };
  const context = { window: {}, URL, URLSearchParams, location, history: { replaceState(state, title, url) { location.search = url.slice(1); } }, document: { body: { dataset: { project: id } }, createElement: tag => new Element(tag), querySelector: selector => roots[selector] || null } };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync('projects.js','utf8'),context);
  vm.runInContext(fs.readFileSync('app.js','utf8'),context);
  return { roots, context };
}
const home = render();
assert.equal(home.roots['#banners'].children.length,home.context.window.HAKO_PROJECTS.length);
const gallery = home.roots['#banners'];
const all = home.context.window.HAKO_PROJECTS;
const changed = project => Date.parse(project.updatedAt || project.publishedAt);
const pages = list => list.map(project => project.page);
const byUpdate = [...all].sort((a, b) => changed(b) - changed(a));
const shownIn = page => page.roots['#banners'].children.filter(card => !card.hidden).map(card => card.href);
const control = (page, test) => flatten(page.roots['#catalog-controls']).find(test);
const chip = (page, label) => control(page, node => node.className === 'chip' && node.textContent === label);
const PAGE_SIZE = 20;
const firstPage = list => list.slice(0, PAGE_SIZE);
assert.deepEqual(shownIn(home), firstPage(pages(byUpdate)));

for (const project of all) {
  assert(['tactics', 'rpg', 'wuxia', 'vn', 'action'].includes(project.genre), project.id);
  assert(project.patchPlatforms.length && project.patchPlatforms.every(key => ['windows', 'android', 'steamdeck'].includes(key)), project.id);
  assert.equal(typeof project.needsOriginal, 'boolean', project.id);
  if (project.updatedAt) assert(Date.parse(project.updatedAt) >= Date.parse(project.publishedAt), project.id);
}

// Latest updates, upcoming projects
const latest = home.roots['#latest-updates'];
assert.deepEqual(flatten(latest).filter(node => node.tag === 'a').map(node => node.href), pages(byUpdate).slice(0, 4));
const upcomingItems = home.context.window.HAKO_UPCOMING;
assert(upcomingItems.every(item => ['progress', 'poll'].includes(item.status) && (!item.image || fs.existsSync(item.image))));
assert.equal(flatten(home.roots['#upcoming']).filter(node => node.className === 'upcoming-item').length, upcomingItems.length);
const voteHtml = fs.readFileSync('vote.html', 'utf8');
const pollTitles = [...voteHtml.matchAll(/class="poll-option-name">([^<]+)</g)].map(match => match[1]);
assert.deepEqual([...upcomingItems].filter(item => item.status === 'poll').flatMap(item => item.detail.split(' · ')), pollTitles);
// Every poll option must be registered in the database script.
const pollIds = [...voteHtml.matchAll(/name="game" value="([^"]+)"/g)].map(match => match[1]);
const registered = fs.readFileSync('poll-games.sql', 'utf8').match(/insert into haniho_poll\.games \(id\) values([\s\S]*?)on conflict/)[1];
assert.deepEqual([...registered.matchAll(/'([^']+)'/g)].map(match => match[1]), pollIds);
assert.equal(pollTitles.length, pollIds.length);

// Chips toggle, combine, and are saved in the URL.
chip(home, 'Visual novel').events.click();
assert.deepEqual(shownIn(home), pages(byUpdate.filter(project => project.genre === 'vn')));
assert.equal(home.context.location.search, '?genre=vn');
assert.equal(latest.hidden, true);
chip(home, 'Visual novel').events.click();
assert.equal(home.context.location.search, '');
chip(home, 'Chiến thuật').events.click();
chip(home, 'Android').events.click();
assert.deepEqual(shownIn(home), pages(byUpdate.filter(project => project.genre === 'tactics' && project.patchPlatforms.includes('android'))));
const resetButton = control(home, node => node.className === 'catalog-reset');
assert.equal(resetButton.hidden, false);
resetButton.events.click();
assert.equal(shownIn(home).length, Math.min(all.length, PAGE_SIZE));
assert.equal(resetButton.hidden, true);

// Only series with several projects get a chip.
for (const series of new Set(all.map(project => project.series))) {
  const members = all.filter(project => project.series === series);
  assert.equal(Boolean(chip(home, series)), members.length > 1, series);
}

// Search ignores accents and covers Vietnamese, original and developer names.
const searchBox = control(home, node => node.className === 'catalog-search');
const find = text => { searchBox.value = text; searchBox.events.input(); return shownIn(home); };
assert.deepEqual(find('hoat hiep'), ['legend-of-mortal.html']);
assert.deepEqual(find('Phong Trần'), ['blades-of-jianghu.html']);
assert.deepEqual(find('戦国'), ['sengoku-rance.html']);
assert.deepEqual(find('eushully'), ['amayui-castle-meister.html']);
assert.deepEqual(find('khong-co-game-nay'), []);
find('');

// Sorting and restoring state from a shared link.
const sortBox = control(home, node => node.className === 'catalog-sort');
const oldest = pages([...all].sort((a, b) => Date.parse(a.publishedAt) - Date.parse(b.publishedAt)));
sortBox.value = 'oldest'; sortBox.events.change();
assert.deepEqual(shownIn(home), firstPage(oldest));
const shared = render(undefined, '?series=Rance&type=patch&sort=oldest');
assert.deepEqual(shownIn(shared), oldest.filter(page => all.some(project => project.page === page && project.series === 'Rance' && project.needsOriginal)));
assert.equal(shownIn(render(undefined, '?genre=unknown&sort=toString')).length, Math.min(all.length, PAGE_SIZE));

// Pagination: every project appears exactly once, and the page is kept in the URL.
const pageCount = Math.ceil(all.length / PAGE_SIZE);
const pagesOf = page => page.roots['#catalog-pages'];
const pageButton = (page, label) => pagesOf(page).children.find(node => node.textContent === label);
const paged = render();
assert.equal(pagesOf(paged).hidden, pageCount < 2);
const seen = [];
for (let number = 1; number <= pageCount; number += 1) {
  assert.deepEqual(shownIn(paged), pages(byUpdate).slice((number - 1) * PAGE_SIZE, number * PAGE_SIZE));
  assert.deepEqual(shownIn(render(undefined, `?page=${number}`)), shownIn(paged));
  assert.equal(pageButton(paged, String(number))['aria-current'], 'page');
  assert.equal(pageButton(paged, '← Trước').disabled, number === 1);
  assert.equal(pageButton(paged, 'Tiếp →').disabled, number === pageCount);
  seen.push(...shownIn(paged));
  if (number < pageCount) { pageButton(paged, 'Tiếp →').events.click(); assert.equal(paged.context.location.search, `?page=${number + 1}`); }
}
assert.equal(new Set(seen).size, all.length);
chip(paged, 'Visual novel').events.click();
assert.equal(paged.context.location.search, '?genre=vn');
assert.equal(pagesOf(paged).hidden, true);
assert.deepEqual(shownIn(render(undefined, '?page=999')), pages(byUpdate).slice((pageCount - 1) * PAGE_SIZE));
for (const bad of ['0', '-1', 'x', '1.5']) assert.deepEqual(shownIn(render(undefined, `?page=${bad}`)), firstPage(pages(byUpdate)));
console.log('PASS: catalog data, search, filter chips, sorting and shareable URLs.');
const homepage = fs.readFileSync('index.html','utf8');
assert(!homepage.includes('id="downloads"'));
assert(!homepage.includes('id="project-list"'));
for (const project of home.context.window.HAKO_PROJECTS) {
  assert(fs.existsSync(project.page));
  assert(home.roots['#banners'].children.some(node=>node.href===project.page));
  const { roots } = render(project.id);
  assert.equal(roots['#project-list'].children.length,1);
  assert.equal(roots['#download-list'].children.length,1);
  const hasPatch = project.downloads.some(item => item.kind !== 'guide' && item.url);
  const banner = home.roots['#banners'].children.find(node => node.href === project.page);
  assert.equal(flatten(banner).some(node => node.textContent === 'Coming soon'), !hasPatch);
  assert(!flatten(roots['#download-list']).some(node => /coming soon/i.test(node.textContent ?? '')));
  assert.equal(roots['#project-list'].children[0].id,project.id);
  assert.equal(flatten(roots['#download-list']).filter(node=>node.className==='pending').length,project.downloads.filter(item=>!item.url).length);
  const sidebar = flatten(roots['#project-list']).find(node => node.tag === 'aside');
  const info = flatten(sidebar);
  assert(info.some(node => node.textContent === 'Thông tin bản Việt hóa'));
  assert.deepEqual(info.filter(node => node.tag === 'dt').map(node => node.textContent),
    ['Tựa gốc', 'Nhà phát triển', 'Nền tảng', 'Engine', 'Độ dài script', 'Dạng phát hành', 'Ngày đăng', ...(project.updatedAt ? ['Cập nhật'] : [])]);
  assert(info.filter(node => node.tag === 'dd').every(node => node.textContent || node.children.length));
  const posted = info.find(node => node.tag === 'time');
  assert.equal(posted.dateTime, project.publishedAt);
  assert(posted.textContent && Number.isFinite(Date.parse(posted.dateTime)));
  const summary = flatten(roots['#download-list']).find(node => node.className === 'release-summary');
  const summaryText = flatten(summary).map(node => node.textContent);
  assert(project.requires && summaryText.includes(project.requires), project.id);
  assert.equal(project.requires === 'Không cần game gốc', !project.needsOriginal, project.id);
  if (project.version) assert(summaryText.includes(project.version));
  const related = flatten(roots.main).filter(node => node.className === 'related-item').map(node => node.href);
  assert.equal(new Set(related).size, 4); assert(!related.includes(project.page));
  const siblings = all.filter(other => other !== project && other.series === project.series).map(other => other.page);
  assert(siblings.slice(0, 4).every(page => related.includes(page)), project.id);
  const html=fs.readFileSync(project.page,'utf8');
  assert(html.includes(`property="og:image" content="https://mymy0201.github.io/${project.banner}"`));
  assert(html.includes(`rel="canonical" href="https://mymy0201.github.io/${project.page}"`));
  assert(html.includes(`data-project="${project.id}"`));
  assert(html.includes(`<title>${project.title} — Haniho</title>`));
  const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map(match=>match[1]));
  for(const root of Object.values(roots)) for(const node of flatten(root)) if(node.id) { assert(!ids.has(node.id)); ids.add(node.id); }
  for(const match of html.matchAll(/href="#([^"]+)"/g)) assert(ids.has(match[1]));
  for(const root of Object.values(roots)) for(const node of flatten(root)) if(node.href?.startsWith('#')) assert(ids.has(node.href.slice(1)));
  assert(html.includes('href="index.html"'));
}
for(const file of ['index.html', 'vote.html', ...home.context.window.HAKO_PROJECTS.map(project => project.page), 'style.css', 'app.js', 'projects.js', 'vote.js']) assert(fs.readFileSync(file).equals(fs.readFileSync('dist/'+file)));
for (const file of ['favicon.svg', 'favicon-32.png', 'favicon-180.png', 'og-image.jpg']) assert(fs.readFileSync('img/' + file).equals(fs.readFileSync('dist/img/' + file)));
for (const file of ['index.html', 'vote.html']) assert(fs.readFileSync(file, 'utf8').includes('img/og-image.jpg'));
console.log('PASS: banners-only homepage, separate project URLs, isolated content and downloads, page titles, return links, anchors and deployment copies.');
for (const project of home.context.window.HAKO_PROJECTS) {
  assert(project.banner.startsWith('img/'));
  const bytes=fs.readFileSync(project.banner);
  assert(bytes.length>1000);
  assert.equal(bytes[0],255); assert.equal(bytes[1],216);
  assert(bytes.equals(fs.readFileSync('dist/'+project.banner)));
  const html=fs.readFileSync(project.page,'utf8');
  assert(html.includes(`src="${project.banner}"`));
  assert(!html.includes('img/ava.png'));
  assert(!html.includes('header-img-background.jpg'));
  for (const { url } of [{ url: project.artworkSource }, ...(project.extraArtwork || [])]) assert(html.includes(url));
  const slug = project.page.replace('.html', '');
  assert(html.includes(`data-page-views="${slug}"`));
}
console.log('PASS: local JPEG assets, detail-page images and artwork credits, no unrelated template art, matching deployed images.');

for (const { id } of home.context.window.HAKO_PROJECTS) {
  const { roots, context }=render(id);
  const project=context.window.HAKO_PROJECTS.find(p=>p.id===id);
  const count = project.screenshots.length;
  const cards=roots['#screenshot-list'].children.filter(node=>node.tag==='figure');
  assert.equal(cards.length,count);
  for(const shot of project.screenshots) {
    assert(fs.existsSync(shot.src));
    assert(fs.readFileSync(shot.src).equals(fs.readFileSync('dist/'+shot.src)));
  }
  if (count) {
    let prevented=false;
    cards[0].children[0].events.click({preventDefault(){prevented=true;}});
    assert(prevented); assert(roots['#image-viewer'].open);
    assert.equal(roots['#viewer-image'].src,project.screenshots[0].src);
    roots['#viewer-prev'].events.click();
    assert.equal(roots['#viewer-image'].src,project.screenshots[count-1].src);
    roots['#image-viewer'].events.keydown({key:'ArrowRight',preventDefault(){}});
    assert.equal(roots['#viewer-image'].src,project.screenshots[0].src);
    roots['#viewer-close'].events.click(); assert.equal(roots['#image-viewer'].open,false);
    prevented=false;
    cards[0].children[0].events.click({ctrlKey:true,preventDefault(){prevented=true;}});
    assert.equal(prevented,false);
  } else assert(roots['#screenshot-list'].children.some(node=>node.className==='gallery-empty'));
}
console.log('PASS: All project screenshot galleries, image files, enlarged viewer, previous/next wrap, arrow keys, close and normal new-tab behavior.');

for (const [id, version, fileId] of [['rance','1.0','1285iwtbB69V6vDdtPhjKLOb_lHCdZnmo'],['vestaria','1.0','1FccgbILy9kiOHPJW_T_xcpESbPp9FjqF']]) {
  const { roots, context } = render(id);
  const project = context.window.HAKO_PROJECTS.find(item=>item.id===id);
  assert.equal(project.version,version);
  const nodes=flatten(roots['#download-list']);
  assert(nodes.some(node=>node.tag==='a' && node.href.includes(fileId)));
  assert.equal(nodes.filter(node=>node.className==='changelog-entry').length,project.changelog.length);
  const guide=flatten(roots['#project-guide-content']);
  if(id==='vestaria') {
    assert.equal(guide.filter(node=>node.tag==='kbd').length,15);
    assert(guide.some(node=>node.textContent==='14:51 · 21/10/2026 — Phiên bản 1.0')===false);
  } else {
    assert(guide.some(node=>node.href==='https://github.com/kichikuou/xsystem35-sdl2/releases'));
    assert(guide.some(node=>node.textContent?.includes('xsystem35.exe')));
  }
}
console.log('PASS: verified Drive mapping, release versions, changelog entries, 15 Vestaria controls and Rance PC/Android guide.');

const vestariaNotes = flatten(render('vestaria').roots['#download-list']);
assert(vestariaNotes.some(node => node.tag === 'a' && node.textContent === 'Trung Bùi'));
const vestaria2Notes = flatten(render('vestaria2').roots['#download-list']);
assert(vestaria2Notes.some(node => node.textContent?.includes('Đã dịch 100%')));
assert(vestaria2Notes.some(node => node.textContent?.includes('629') && node.textContent.includes('276')));

const ranceX = render('rance-x').roots;
assert.deepEqual(flatten(ranceX['#project-guide-content']).filter(node => node.tag === 'kbd').map(node => node.textContent),
  ['E', 'D', 'Q', 'R', 'F', 'F', '1 / 2 / 3', 'E']);
const ranceXDownloads = flatten(ranceX['#download-list']);
assert.equal(ranceXDownloads.filter(node => node.tag === 'a').length, 1);
assert(ranceXDownloads.some(node => node.textContent?.includes('Đức Trần và Mango-chan')));
