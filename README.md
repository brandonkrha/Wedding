# Katie & Brandon — wedding website

Live at **https://katieandbrandonkrha.com** (placeholder: change it in the two places listed below).

## Files

| File | What it is |
|---|---|
| `index.html` | The save-the-date homepage |
| `wedding.ics` | Calendar file behind the "Add to Apple Calendar" button |
| `og-image.jpg` | Preview image shown when the link is texted or shared |
| `favicon.svg` | Little K&B icon in the browser tab |
| `CNAME` | Tells GitHub Pages which domain to use |
| `.nojekyll` | Tells GitHub to serve the files as-is |

## Changing the domain

If you buy a different domain, update it in:
1. `CNAME` (the only line in the file)
2. `index.html`: the two `og:url` / `og:image` lines near the top

## Setup (one-off, ~30 minutes)

### 1. Buy the domain
- Buy `katieandbrandonkrha.com` (or your choice) from a registrar such as Cloudflare, Namecheap or VentraIP.
- Turn on **domain privacy** (WHOIS privacy) so your name and address aren't public.
- Turn **off** auto-renew if you only want it for a year (you can do this later).

### 2. Create the repo
- New **public** repo, e.g. `wedding`. (Free GitHub Pages needs a public repo.)
- Add all the files in this folder to the root of the `main` branch and push.

### 3. Turn on GitHub Pages
- Repo → **Settings → Pages**
- Source: **Deploy from a branch** → Branch: `main`, folder: `/ (root)` → Save.
- Under **Custom domain**, enter `katieandbrandonkrha.com` → Save.

### 4. Add DNS records at your registrar
Delete any existing "parking" A/CNAME records for the root domain, then add:

| Type | Host / Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `YOUR-GITHUB-USERNAME.github.io` |

If you use Cloudflare, set these records to **DNS only** (grey cloud), not proxied.

### 5. Verify the domain (stops anyone else using it on GitHub)
- Your GitHub **profile Settings → Pages → Add a domain**, enter the domain, and add the TXT record it gives you at your registrar.

### 6. Turn on HTTPS
- Once DNS has updated (usually under an hour, can take up to 24h), go back to **Settings → Pages** and tick **Enforce HTTPS**.

### 7. Test
- Open the site on an iPhone and tap **Add to Apple Calendar**: it should offer to add the event.
- Tap **Add to Google Calendar** and **View on map**.
- Text the link to yourself and check the preview image appears.

## Privacy rules for this repo

The repo is public, so **never commit**:
- guest names, addresses, phone numbers or emails
- RSVP responses, dietary needs
- seating plans, supplier contracts or prices

Those live in private tools (Google Form/Sheet for RSVPs, a private sheet for seating) and the website only *links* to the RSVP form.

## Roadmap

1. ✅ Save the date (now)
2. Invitation & details pages: schedule, accommodation near Church Point, dress code, FAQ
3. RSVP: Google Form linked from the site; responses go to a private Google Sheet
4. Seating & planning: kept private (not on this site), shared only with Katie, Brandon and venue staff

## After the wedding

1. Repo → Settings → Pages → **Unpublish**, or delete the repo.
2. Remove the verified domain from your GitHub settings.
3. Turn off auto-renew at the registrar and let the domain lapse.
