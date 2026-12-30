# Haniho — static project site

The homepage is a searchable catalog of game projects with filters for genre, platform, release type and series. Filters are kept in the URL (for example `?genre=vn`), so a filtered list can be shared. The catalog shows 20 projects per page (`PAGE_SIZE` in `app.js`); later pages use `?page=2`. Each project has its own page, following the supplied theme: charcoal navigation, yellow accents and download section, white content, and a gray information sidebar.

## Files

- index.html — homepage catalog (hand-written, except the link preview tags and no-JavaScript links)
- vote.html — poll page (hand-written, except the link preview tags)
- <game>.html — one page per game, generated; do not edit by hand
- build.cjs — generates the game pages and refreshes dist/
- optimize-images.py — shrinks oversized covers and screenshots
- verify.cjs — checks
- projects.js — shared project descriptions, links, versions, banner paths and credits
- style.css — responsive styles (600px and 850px breakpoints)
- app.js — gallery and project rendering
- img/<game-page-slug>/cover/ — landscape banner and grid poster
- img/<game-page-slug>/screenshots/ — in-game screenshots
- dist/ — deployable files
- template-original/ — preserved original template HTML and styles

No framework, packages, remote fonts or CDN dependencies are required. The generated pages are committed, so the site also works without running the build. Open index.html directly to view the site. All paths work on GitHub Pages repository subpaths.

## Update project releases

Edit projects.js. Replace an empty downloads URL with a full https:// URL, and update version and releaseNotes. Empty or invalid links remain visibly unavailable. Additional download entries can be added for mirrors or guides.

```js
downloads: [
  { label: "Tải bản vá", url: "https://your-host.example/patch.zip" },
  { label: "Hướng dẫn cài đặt", url: "https://your-host.example/guide" }
]
```

When a release changes, also set `updatedAt`. It drives the default "Mới cập nhật" sort and the "Cập nhật" badge, which shows for 14 days. Projects without `updatedAt` show "Mới" for 14 days after `publishedAt`. List changelog entries newest first.

Every project needs these catalog fields:

| Field | Values |
| --- | --- |
| `genre` | `tactics`, `rpg`, `wuxia`, `vn` or `action` |
| `patchPlatforms` | Platforms the Vietnamese release runs on: `windows`, `android`, `steamdeck` |
| `needsOriginal` | `true` if players need the original game, `false` if the download runs on its own |
| `requires` | Short requirement shown above the download buttons; use `Không cần game gốc` when `needsOriginal` is `false` |
| `vietnameseTitle` | Optional; shown on the card and searchable |

Add `size` (for example `"155 MB"`) to a download entry to show its file size.

The homepage "Sắp tới" section comes from `HAKO_UPCOMING` at the top of `projects.js`. Use `"status": "progress"` for a game being translated and `"poll"` for a series open for votes. Keep poll entries in step with `vote.html`; separate game titles with ` · `.

After any change to `projects.js`, `app.js`, `style.css` or an image, run `node build.cjs`, then `node verify.cjs`. Update `SITE` in `build.cjs` if the domain changes.

Optional page fields: `fullTitle` (longer page heading), `downloadNote` (text under the download buttons), `guideNote` (replaces the common questions) and `extraArtwork` (more image credits).

A series gets its own filter once it has at least two projects.

No project-specific version, progress, release date or patch size has been invented.

## Artwork

The voting thumbnails show [Rance X](https://www.alicesoft.com/rance10/), [Daiteikoku](https://enquete.alicesoft.com/daiteikoku/special2_15.html), [Baldr Heart](https://flagments.jp/collabo/giga_final/), and [Amayui Labyrinth Meister](https://home.gamer.com.tw/artwork.php?sn=5015898).

All three images are real product artwork or a game screenshot, downloaded on 26 October 2026. No AI-generated artwork is used. Images are displayed with object-fit: contain so the original covers remain uncropped. Original game images replace the unrelated Rewrite template image and avatar on the active pages.

| Local file | Image | Source page | Original asset |
| --- | --- | --- | --- |
| img/vestaria-saga-i-plus/cover/banner.jpg | Vestaria Saga I+ gameplay screenshot, specifically from I+ coverage | https://automaton-media.com/articles/newsjp/20240425-291095/ | https://automaton-media.com/wp-content/uploads/2024/04/20240425-291095-header.jpg |
| img/kichikuou-rance/cover/banner.jpg | Kichikuou Rance original cover art | https://stash.games/games/kichikuou-rance | https://images.igdb.com/igdb/image/upload/t_1080p_2x/co3u55.jpg |
| img/renalith-saga/cover/banner.jpg | Renalith Saga official storefront product image | https://www.dlsite.com/maniax/work/=/product_id/RJ235129.html | https://img.dlsite.jp/modpub/images2/work/doujin/RJ236000/RJ235129_img_main.jpg |
| img/vestaria-saga-ii-remake/cover/banner.jpg | Vestaria Saga II Steam store banner | https://store.steampowered.com/app/1811600/Vestaria_Saga_II_The_Sacred_Sword_of_Silvanister/ | https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1811600/header.jpg |
| img/blades-of-jianghu/cover/banner.jpg | Blades of Jianghu Steam store banner | https://store.steampowered.com/app/2179300/Blades_of_Jianghu_Ballad_of_Wind_and_Dust/ | https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2179300/header.jpg |
| img/rance-x/cover/banner.jpg | Rance X official website key visual | https://www.alicesoft.com/rance10/ | https://www.alicesoft.com/rance10/ogp.png |

The DLsite asset URL was extracted from the actual product-page HTML. All downloaded images were visually inspected. Artwork remains the property of the respective owners; attribution is included in each project page footer. The image filenames and artwork credit fields are also available in projects.js for maintenance. Replace the files at the paths below to update the artwork without editing HTML.

## Add or replace images offline

Use the folder matching the detail-page filename, without `.html`. For example:

```text
img/kichikuou-rance/
  cover/banner.jpg
  cover/poster.jpg
  screenshots/01.jpg
  screenshots/02.webp
```

Replace `banner.jpg` for the landscape cover shown on the homepage and detail page. Replace `poster.jpg` for the homepage grid cover. Save both covers as JPEGs.

Drop screenshots into the game's `screenshots/` folder, then run `node refresh-screenshots.cjs` from the repo. Use names such as `03-battle.png` with no spaces. The command sorts by filename, keeps captions for files with unchanged names, and updates `projects.js`. Edit captions in `projects.js` if desired. Open `index.html` directly to preview offline.

## Add a project

1. Create `img/<game-page-slug>/cover/` with `banner.jpg` and `poster.jpg`, and add screenshots to `img/<game-page-slug>/screenshots/`.
2. Add the project to `projects.js`. Copying a similar entry is easiest; set `screenshots` to `[]`.
3. Run these commands:

```powershell
node refresh-screenshots.cjs
python optimize-images.py
node build.cjs
node verify.cjs
```

4. For page view counts, register the page slug in Supabase (see "Enable page view counts").

## Refresh deployment files

`node build.cjs` also copies the site to `dist/`.

## Optimize images

Run `python optimize-images.py` (needs [Pillow](https://pypi.org/project/pillow/)), or add `--check` to preview. It resizes and recompresses only covers and screenshots that are over their size budget, keeping filenames and formats. It overwrites files, so keep originals elsewhere if you need them.

## Enable shared project voting

1. In the Supabase project's SQL Editor, run `poll.sql`, `poll-counts.sql` and `poll-games.sql`, in that order. For an existing poll, run only `poll-games.sql`. It checks itself and cancels everything if a check fails.
2. In `vote.html`, set `data-poll-url` to the Supabase project URL and `data-poll-key` to its browser publishable key. The page keeps submissions disabled until both are set. [Supabase API setup](https://supabase.com/docs/guides/api/creating-routes)
3. Deploy the updated static site. Always run the SQL first; the page cannot load the poll without it.

Each browser storage profile can pick up to 3 games and change them later. Percentages are the share of voters who picked a game, so they can add up to more than 100%. Results appear after voting or on request.

To add a game, add a checkbox to `vote.html`, its ID to the list in `poll-games.sql` (same order), and its title to `HAKO_UPCOMING` in `projects.js`. Then run `poll-games.sql` again, build and verify. To retire one, remove it from the same three places; its votes stay in the database.

Suggestions are public. Repeated titles are merged, and each browser can add 5 per day. To hide one:

```sql
update haniho_poll.recommendations set hidden = true where title = 'Exact title';
```

Votes from the earlier series poll stay in `haniho_poll.votes`. Once the new page is live, stop that table from accepting votes:

```sql
revoke execute on function public.haniho_cast_vote(uuid, text) from anon, authenticated;
```

To see the archived series totals:

```sql
select choice, count(*) as votes
from haniho_poll.votes
group by choice
order by votes desc, choice;
```

## Enable page view counts

Run `page-views.sql` in the Supabase SQL Editor. Each page footer shows its total after the first counted visit. Supabase stores one aggregate row per page without individual visit records, and the browser reuses its last total for 30 minutes in the same tab. The numbers measure page views and can include repeat visitors. When adding a page, register its slug in the SQL allowlist; `build.cjs` adds the counter to the page.

## Free hosting

Recommended: GitHub Pages for this small personal/community static archive with public source. Upload the CONTENTS of dist/ to a public repository root, then Settings → Pages → Deploy from a branch → main → /(root). Include .nojekyll. No build command is required. GitHub Free requires a public repository. Keep large game/patch archives on a file host and use download links here; Pages limits include a 1 GB site size and soft 100 GB/month bandwidth limit.

Netlify: drag dist/ into manual deploy, or connect the repository; netlify.toml selects dist. No build command. Its Free plan currently includes 300 shared usage credits/month.

Vercel: framework Other, no build command, output directory dist. Hobby is for personal non-commercial use.

Hosting reference pages (checked 26 October 2026):
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- https://www.netlify.com/pricing/personal-vs-free/
- https://vercel.com/docs/plans/hobby

No external deployment has been created.

## Validation

Run node --check app.js, node --check projects.js and node verify.cjs. The checks verify banner destinations, one project per page, placeholder downloads, titles, internal anchors, return links, local image existence and matching deployment copies.

All three product images were visually inspected, but browser layout QA remains unverified because the preview browser could not access this local workspace page.

## Screenshot galleries

Thumbnails load on demand. Select an image to open the viewer, use the previous/next buttons or arrow keys to cycle, and press Escape to close. The browser returns focus to the triggering link. Ctrl/Cmd-click opens the original image link.

## Published release information supplied by the maintainer

Kichikuou Rance v1.0 revises the entire script and adds word wrapping. The guide includes PC and Android instructions.

Vestaria is now version 1.0, with the Vestaria Saga I Vietnamese.rar Drive link, the supplied hotfix and 21 October 2026 changelog entries (09:00 and 14:51), and all 15 default keyboard bindings. Drive filenames were checked to confirm the link-to-project mapping. Download files themselves were not downloaded or tested.

Edit changelog, installation and controls in projects.js. Changelog entries use a title and items array. Installation entries support title, text and an optional URL/linkLabel. Controls use [setting, action, keys] rows.
