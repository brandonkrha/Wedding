// Shared script for every page except the save-the-date.
// It draws the top navigation and the footer, so you only ever edit them here, once.
{
  // 1. The menu. Change a label or add a page here and every page updates.
  //    rsvpOpen: switch to true when RSVPs go live.
  const rsvpOpen = false;
  const pages = [
    { href: "story.html", label: "Our story" },
    { href: "info.html",  label: "Wedding info" },
    { href: "faq.html",   label: "FAQs" }
  ];

  const here = document.body.dataset.page; // set on each page's <body data-page="...">
  const items = pages.map(p =>
    `<li><a href="${p.href}"${p.href === here ? ' aria-current="page"' : ""}>${p.label}</a></li>`
  ).join("");
  const rsvp = `<li><a class="rsvp" href="rsvp.html"${here === "rsvp.html" ? ' aria-current="page"' : ""}>RSVP${rsvpOpen ? "" : '<span class="soon">soon</span>'}</a></li>`;

  const nav = document.createElement("nav");
  nav.className = "nav";
  nav.setAttribute("aria-label", "Main");
  nav.innerHTML = `<div class="nav-in"><a class="mono" href="index.html" title="Back to the save the date">Katie &amp; Brandon</a><ul class="links">${items}${rsvp}</ul></div>`;
  document.body.prepend(nav);

  // 2. The footer.
  const foot = document.createElement("footer");
  foot.innerHTML = `<div class="mono">K &amp; B</div>
    <p>Friday 5 November 2027 · Pasadena, Church Point</p>
    <p><a href="index.html">Save the date</a> · <a href="info.html">Wedding info</a> · <a href="faq.html">FAQs</a></p>`;
  document.body.append(foot);

  // 3. Keep the section links sitting just under the menu, whatever height the menu wraps to.
  const jump = document.querySelector(".jump");
  const fit = () => {
    const h = getComputedStyle(nav).position === "sticky" ? nav.offsetHeight : 0;
    if (jump) jump.style.top = h + "px";
    document.documentElement.style.scrollPaddingTop = (h + (jump ? jump.offsetHeight : 0) + 12) + "px";
  };
  const navWatch = new ResizeObserver(fit);
  navWatch.observe(nav);

  // 4. Underline the section link for the part of the page you're reading.
  if (jump) {
    const links = [...jump.querySelectorAll("a")];
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(a => { const s = document.querySelector(a.hash); if (s) spy.observe(s); });
  }
}
