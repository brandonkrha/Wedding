# Katie & Brandon — wedding website

Live at **https://katieandbrandonkrha.com**, hosted free on GitHub Pages from this repo.

---

## What's new in this version

- **Save the date (`index.html`)**
  - Your photo now sits in an oval frame at the top.
  - New colour scheme: deep plum background, with plum and mauve as small accents, and near-black text for readability.
  - Bigger text throughout for guests with low vision.
  - A row of links under the card to the new pages.
  - If `couple.jpg` is ever missing, the frame shows a "K & B" monogram instead of a broken image.
- **New pages:** Our story, Wedding info, FAQs and RSVP (coming soon), all matching the plum scheme.
- **Shared menu:** every page except the save the date has the same top menu and footer, controlled from one file (`site.js`).
- **Link preview (`og-image.jpg`)** updated to the new card, so texted links show your photo and names.

## Your to-do list

Search the files for **✏️**: every spot that needs your input is marked with it. Things still to find out or decide:

**Find out**
- [ ] Parking tips at Pasadena (where to park, any costs or limits)
- [ ] Ceremony arrival time, and timings for drinks, canapés and the reception
- [ ] Confirm the drive time from the city (the site says about 45 minutes; adjust if you'd rather say less)

**Decide**
- [ ] Gifts: registry, wishing well, or none
- [ ] The bus home to the city: confirm it's happening (we'll add an "I need the bus" question to the RSVP form)
- [ ] Who guests contact with questions, and how (an email address is safer than a phone number on a public site)

**Send to Claude**
- [ ] The proposal story (when, where, how)
- [ ] Timeline: years for "We met", "Our first date" and other milestones you'd like to add
- [ ] Six to eight photos for Our story, plus one of the venue if you have it
- [ ] Your final photo for the save the date (to replace `couple.jpg`)

**Website admin**
- [ ] Tick **Enforce HTTPS** in Settings → Pages once GitHub's DNS check passes

**Done so far:** venue and wet-weather plan, getting there and home, where to stay, dress code (formal), and the FAQs on children, plus-ones and the unplugged ceremony. How we met is written.

## Files

| File | What it is |
|---|---|
| `index.html` | Save-the-date homepage (has its own styles built in) |
| `couple.jpg` | Photo shown in the oval frame on the save the date |
| `story.html` | Our story |
| `info.html` | Wedding info: the day, venue, getting there, where to stay, what to wear, gifts |
| `faq.html` | FAQs (questions open and close when clicked) |
| `rsvp.html` | RSVP, "coming soon" for now |
| `styles.css` | Shared look for every page except the save the date |
| `site.js` | Shared menu and footer: edit the menu once here and every page updates |
| `pittwater.svg` | Waterfront drawing in the page headers |
| `wedding.ics` | Calendar file behind "Add to Apple Calendar" |
| `og-image.jpg` | Preview image when the link is texted or shared |
| `favicon.svg` | K&B icon in the browser tab |
| `CNAME` | Tells GitHub Pages to use katieandbrandonkrha.com |

## How to update the site

1. Make the change (or get the new file from Claude).
2. In the repo: **Add file → Upload files**, drag the file(s) in, then **Commit changes**. A file with the same name replaces the old one.
3. Wait 1–2 minutes and refresh the site. Use a private window if you still see the old version.

Make sure downloaded files keep their exact names. If your computer renames one to `index (1).html`, rename it back before uploading.

## Editing tips

- **Menu:** edit the `pages` list at the top of `site.js`. To switch RSVPs on, set `rsvpOpen = true`.
- **Photos on other pages:** put images in an `images/` folder, then replace a placeholder such as
  `<div class="photo">Photo</div>` with `<div class="photo"><img src="images/your-photo.jpg" alt="Short description"></div>`.
- **Preview before uploading:** open `index.html` from your computer in a browser and click around.

## Privacy rules for this repo

The repo is public, so **never commit**:
- guest names, addresses, phone numbers or emails
- RSVP responses or dietary needs
- seating plans, supplier contracts or prices

Those live in private tools (a Google Form/Sheet for RSVPs, a private sheet for seating). The website only links to them.

## Roadmap

1. ✅ Save the date live
2. 🟡 Details pages drafted: fill in TBCs, story text and photos
3. ⬜ RSVP: Google Form linked from the site, responses go to a private Google Sheet
4. ⬜ Seating and planning: kept private, off this site
5. ⬜ After the wedding: thank-you note and photo gallery

## One-off setup (already done)

Domain bought at Namecheap; DNS points to GitHub Pages (four A records `185.199.108–111.153`, four AAAA records `2606:50c0:8000–8003::153`, CNAME `www` → `brandonkrha.github.io`); domain verified in GitHub settings. Remaining: tick **Enforce HTTPS** in Settings → Pages once GitHub allows it.

## After the wedding

1. Repo → Settings → Pages → **Unpublish**, or delete the repo.
2. Remove the verified domain from your GitHub settings.
3. Turn off auto-renew at Namecheap and let the domain lapse.
