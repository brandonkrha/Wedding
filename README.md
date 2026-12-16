# Katie & Brandon — wedding website

Live at **https://katieandbrandonkrha.com**, hosted free on GitHub Pages from this repo.

---

## What's new in this version

- **New save the date (`index.html`): a photobooth and a love letter.**
  - **First screen:** "Katie & Brandon Krha · We are getting *Married*", a silver photobooth slot that prints one black-and-white photo strip of four photos, feeding it out in small stop-start jolts like an old photobooth, holding it, then printing it again, then "Save the *Date*", 5th November 2027 and an **Open invitation** button.
  - **After opening:** "Please save the date for the wedding of Katie & Brandon Krha", the date and place, then a collage: a tilted black-and-white photo with "Save the *Date*" across it, an ivory letter card with a Church Point postmark ("We'd love to celebrate this special day with you"), and a photo strip tucked across them.
  - Then, unchanged: the countdown, "Formal invitation to follow", the calendar and map buttons, the address, the links to Our story, Wedding info, FAQs and RSVP (**hidden for now**, see below), and a **Reopen invitation** link underneath that takes guests back to the photobooth to watch it again.
  - Everything fades gently into view as guests scroll. With "reduce motion" switched on, nothing moves and the strip simply sits in the photobooth.
  - Linking straight to `katieandbrandonkrha.com/#details` skips the first screen.
- **New file `photos.js`:** the one place to change the photos (see Editing tips). Photos are turned black and white automatically, so colour photos are fine.
- **Strip photos:** `images/strip-padar.jpg`, `strip-hunter-valley.jpg`, `strip-dancing.jpg` and `strip-florence.jpg` are sharp copies cropped to the photobooth frame shape.
- **Link preview (`og-image-v2.jpg`)** remade to show the collage and names.
- The background on every page is now the same warm ivory.

## Your to-do list

Search the files for **✏️**: every spot that needs your input is marked with it.

**Find out**
- [ ] Ceremony arrival time, and timings for drinks, canapés and the reception

**Decide**
- [ ] Gifts: registry, wishing well, or none
- [ ] The bus home to the city: confirm it's happening (we'll add an "I need the bus" question to the RSVP form)

**Send to Claude (photos go in the `images` folder)**
- [ ] Dress-code inspiration photos (two spots ready on the info page)
- [ ] Optional: a short video (spot ready at the bottom of Our story), a venue photo, more gallery photos (one empty spot ready)
- [ ] If the Manarola photo is from the web, one of your own from that day

**Save the date**
- [ ] Swap in your engagement photos when you have them (edit `photos.js`)


**Website admin**
- [ ] Tick **Enforce HTTPS** in Settings → Pages once GitHub's DNS check passes

**Done so far:** save the date and photo; venue and wet-weather plan; getting there and home, including parking and the public bus; where to stay; dress code; FAQs; How we met; the proposal with photos; the full timeline from June 2015 to the wedding; a 14-photo gallery (click any photo to see it full size).

## Files

| File | What it is |
|---|---|
| `photos.js` | ✏️ The list of photos used on the save the date |
| `index.html` | Save-the-date homepage (has its own styles built in) |
| `couple.jpg` | Original Komodo couple photo (the strip uses the copy `images/strip-padar.jpg`) |
| `images/` | All photos: Our story page, plus the `polaroid-*.jpg` and `footer-hunter-valley.jpg` copies used on the save the date |
| `story.html` | Our story |
| `info.html` | Wedding info: the day, venue, getting there, where to stay, what to wear, gifts |
| `faq.html` | FAQs (questions open and close when clicked) |
| `rsvp.html` | RSVP, "coming soon" for now |
| `styles.css` | Shared look for every page except the save the date (olive and plum colours are set at the top) |
| `site.js` | Shared menu and footer: edit the menu once here and every page updates |
| `pittwater.svg` | Waterfront drawing in the page headers |
| `wedding.ics` | Calendar file behind "Add to Apple Calendar" |
| `og-image-v2.jpg` | Preview image when the link is texted or shared |
| `favicon.svg` | K&B icon in the browser tab |
| `CNAME` | Tells GitHub Pages to use katieandbrandonkrha.com |

## How to update the site

1. Make the change (or get the new file from Claude).
2. In the repo: **Add file → Upload files**, drag the file(s) in, then **Commit changes**. A file with the same name replaces the old one.
3. Wait 1–2 minutes and refresh the site. Use a private window if you still see the old version.

Make sure downloaded files keep their exact names. If your computer renames one to `index (1).html`, rename it back before uploading.

## Editing tips

- **Page links hidden for launch:** the Our story, Wedding info, FAQs and RSVP links on the save the date are switched off, so guests only see the save the date. The pages still work if you type the address, for testing: `katieandbrandonkrha.com/story.html`, `/info.html`, `/faq.html`, `/rsvp.html`. To show the links again, open `index.html`, search for ✏️ Hidden for now, and delete the word `hidden` on the line below it.

- **Save-the-date photos: edit `photos.js`.**
  1. Upload the new photo into the `images` folder.
  2. Open `photos.js` and change a file name in the `strip` list, or the `feature` line for the big "Save the Date" photo. Keep the quote marks and the comma at the end of each line.
  3. Upload `photos.js` again. That's it: both photo strips and the big photo update together.
  - The strip holds four photos, top to bottom. The same strip appears in the photobooth and tucked in after opening.
  - Landscape photos with your faces near the middle crop best. Use photos at least 1000 pixels wide so they stay sharp.
- **Testing:** add `#details` to the address to skip the first screen.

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
