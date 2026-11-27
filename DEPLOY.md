# PixelProTech Institution: go-live steps (about 20 minutes)

Everything is in this one flat folder. Nothing is in a subfolder.

## 1. The backend (Cloudflare)
Needs Node on any computer, once.
1. `npm i -g wrangler` then `wrangler login`
2. `wrangler d1 create pixelprotech-institution` and copy the `database_id` it prints into `wrangler.toml`
3. `wrangler d1 execute pixelprotech-institution --remote --file=schema.sql`
4. `wrangler d1 execute pixelprotech-institution --remote --file=seed.sql`
5. `wrangler secret put OPENROUTER_API_KEY`  (paste the key when asked; it is never in any file)
6. `wrangler secret put SESSION_SECRET`  (paste any long random string, 40+ characters)
7. Edit `ALLOWED_ORIGIN` and `ADMIN_EMAIL` in `wrangler.toml`
8. `wrangler deploy`  -> it prints your Worker address

## 2. The frontend (GitHub Pages, web upload)
1. Open `config.js` and set `window.PPT_API = "https://your-worker-address"`
2. Upload ONLY these files to the repo root: index.html, style.css, app.js, art.js, config.js, sw.js, manifest.webmanifest, logo.svg, icon-192.png, icon-512.png, icon-maskable-512.png
   (worker.js, schema.sql, seed.sql, wrangler.toml and this file are for Cloudflare; keep them out of the public repo if you like)
3. Settings > Pages > deploy from branch. Open the site.

## 3. First run
1. Register with the email in ADMIN_EMAIL. That account is the administrator.
2. Admin > People lets you promote educators. Educators and admins see "Marking".
3. Take the course yourself once, including the final, to see the review flow.

## Notes
- Certificates are labelled as internal records, never as accredited qualifications.
- Written answers are read by a person. The AI mark is only a preview.
- AI limits per learner per day, an on/off switch and cost prices are in Admin.
- Add lessons: edit curriculum-src.js, run `node gen-seed.js seed.sql`, then `wrangler d1 execute pixelprotech-institution --remote --file=seed.sql` (it replaces rows by id, so learner progress is kept).
