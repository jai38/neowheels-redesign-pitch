/* Shared chrome for the Neo Wheels client demo: header, footer, demo bar, product cards */
(() => {
  const N = window.NEO;
  const inFrame = window.self !== window.top;
  if (inFrame) document.documentElement.classList.add("in-frame");
  const page = document.body.dataset.page || "";
  const ico = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 7h14l-1.5 13h-11z"/><path d="M9 7a3 3 0 016 0"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h12"/></svg>',
    eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    car: '<svg viewBox="0 0 24 24"><path d="M3 15l2-6h14l2 6v4H3z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
    wa: '<svg viewBox="0 0 32 32"><path d="M16 3a13 13 0 00-11.2 19.6L3 29l6.6-1.7A13 13 0 1016 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1116 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 01-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 00-.9.4 3.7 3.7 0 00-1.2 2.8 6.5 6.5 0 001.4 3.4 14.8 14.8 0 005.7 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 002.2-1.6 2.8 2.8 0 00.2-1.6c-.1-.1-.3-.2-.6-.3z"/></svg>',
    desk: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/></svg>',
    tab: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/></svg>',
    mob: '<svg viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2"/></svg>'
  };
  N.ico = ico;
  N.waLink = (msg) => `https://wa.me/${N.WA}?text=${encodeURIComponent(msg)}`;
  N.pLink = (p) => `product.html?p=${encodeURIComponent(p.id)}`;

  const navItems = [["index.html", "Home", "home"], ["listing.html", "Shop Alloys", "listing"], ["listing.html#by-car", "Shop by Car", ""], ["listing.html#by-size", "Shop by Size", ""], ["listing.html?sale=1", "Sale", "sale"], ["https://neowheelmatch.com/", "WheelMatch", ""], ["#", "Blog", ""]];
  const header = `
  <div class="promo"><b>Mega Sale</b> · Complimentary accident protection cover + gift worth up to ₹3,000 on online orders · <a href="listing.html">Shop now →</a></div>
  <header class="hdr"><div class="wrap">
    <button class="ic burger" aria-label="Menu" onclick="document.getElementById('drawer').classList.add('open')">${ico.menu}</button>
    <a class="logo" href="index.html"><span class="badge"><img src="https://www.neowheels.com/static/front/images/logo-dark.png" alt="Neo Wheels"></span></a>
    <nav class="nav">${navItems.map(([h, t, k]) => `<a href="${h}" class="${k === page ? "on" : ""} ${k === "sale" ? "sale" : ""}">${t}</a>`).join("")}</nav>
    <label class="search">${ico.search}<input placeholder="Search designs, cars, sizes…"></label>
    <div class="icons">
      <a class="ic hide-m" href="#" aria-label="Account">${ico.user}</a>
      <a class="ic hide-m" href="#" aria-label="Wishlist">${ico.heart}</a>
      <a class="ic" href="#" aria-label="Cart">${ico.bag}<i>2</i></a>
    </div>
  </div></header>
  <div class="drawer" id="drawer" onclick="if(event.target===this)this.classList.remove('open')"><nav>
    <a class="logo" href="index.html" style="border:0;margin-bottom:10px"><span class="badge"><img src="https://www.neowheels.com/static/front/images/logo-dark.png" alt="Neo Wheels"></span></a>
    ${navItems.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="#">About</a><a href="#">Contact</a><a href="#">Warranty</a>
  </nav></div>`;
  document.body.insertAdjacentHTML("afterbegin", header);

  const statics = ["About Us", "Contact Us", "FAQ", "Warranty", "Warranty Registration", "Return Policy", "Privacy Policy", "Terms & Conditions", "Disclaimer", "Shipping Policy", "Dealer Locator", "Become a Dealer", "Careers", "Blog", "Alloy Wheel Guide", "PCD & Offset Explained", "Care & Cleaning", "Press & Events"];
  const footer = `
  <footer class="foot"><div class="wrap">
    <div class="news"><h3>Join the Neo Wheels family.<br><span style="color:#ff6b63">New launches, first.</span></h3>
      <form onsubmit="event.preventDefault();this.querySelector('button').textContent='Subscribed ✓'"><input type="email" placeholder="Your email address"><button class="btn btn-red" style="height:46px">Subscribe</button></form></div>
    <div class="fgrid">
      <div><a class="logo" href="index.html"><span class="badge" style="background:#1c1c1e"><img src="https://www.neowheels.com/static/front/images/logo-dark.png" alt="Neo Wheels"></span></a>
        <p style="margin-top:18px;max-width:300px">India’s No.1 alloy wheel brand. BIS certified, ARAI tested, proudly made in India for 28 years.</p>
        <div class="soc"><a href="https://www.instagram.com/neowheels">Ig</a><a href="https://www.youtube.com/@neowheelsindia">Yt</a><a href="https://www.facebook.com/neo.wheels">Fb</a><a href="https://twitter.com/neowheelsltd">X</a></div></div>
      <div><h4>Shop</h4><a href="listing.html">All Alloys</a><a href="listing.html?sale=1">Sale</a><a href="listing.html#by-car">Shop by Car</a><a href="listing.html#by-size">Shop by Size</a><a href="https://neowheelmatch.com/">WheelMatch</a></div>
      ${[0, 1].map(c => `<div><h4>${c ? "Support" : "Company"}</h4>${statics.slice(c * 9, c * 9 + 9).map(s => `<a href="#">${s}</a>`).join("")}</div>`).join("")}
      <div><h4>Contact</h4><a href="tel:+918169667056">+91 81696 67056</a><a href="mailto:sales@neowheels.com">sales@neowheels.com</a><p>Lower Parel West, Mumbai 400013</p><p>Mon–Sat · 10am–6:30pm</p></div>
    </div>
    <div class="legal"><span>© 2026 Neo Wheels Limited. All rights reserved.</span><span>BIS certified · ARAI tested · Lifetime limited structural warranty</span></div>
  </div></footer>
  <a class="wa-float" href="${N.waLink("Hi Neo Wheels, I need help choosing alloys for my car.")}" target="_blank" aria-label="Chat on WhatsApp">${ico.wa}</a>`;
  document.body.insertAdjacentHTML("beforeend", footer);

  // demo device bar (opens tablet/mobile in a full-page viewer)
  const here = location.pathname.split("/").pop() + location.search;
  document.body.insertAdjacentHTML("beforeend", `<div class="demo-bar"><span>Client demo</span>
    <a class="on" href="${here}">${ico.desk}Desktop</a>
    <a href="view.html?d=tablet&p=${encodeURIComponent(here)}">${ico.tab}Tablet</a>
    <a href="view.html?d=mobile&p=${encodeURIComponent(here)}">${ico.mob}Mobile</a></div>`);

  // product card
  N.card = (p) => {
    const sibs = N.siblings(p);
    return `<article class="pcard">
      <a class="stage" href="${N.pLink(p)}">
        <div class="tags">${p.badge ? `<span class="tag ${p.badge === "New" ? "dark" : "red"}">${p.badge}</span>` : ""}${p.dia >= 20 ? '<span class="tag">20"+</span>' : ""}</div>
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </a>
      <div class="quick"><a href="#" title="Wishlist">${ico.heart}</a><a href="https://neowheelmatch.com/" target="_blank" title="View on your car">${ico.car}</a><a href="${N.pLink(p)}" title="Quick view">${ico.eye}</a></div>
      <div class="info">
        <div class="row"><div><a href="${N.pLink(p)}"><h3>${p.design}</h3></a><div class="meta">${p.size}" · ${p.pcd} · ${p.finishName}</div></div>
          <div class="sw">${sibs.slice(0, 4).map(s => `<a href="${N.pLink(s)}" title="${s.finishName}" class="${s === p ? "on" : ""}" style="--a:${s.sw[0]};--b:${s.sw[1]}"></a>`).join("")}</div></div>
        <div class="price"><b>${N.inr(p.price)}</b><s>${N.inr(p.mrp)}</s><em>Save ${N.inr(p.mrp - p.price)}</em></div>
        <div class="per">per wheel · incl. of all taxes</div>
        <div class="acts"><a class="btn btn-red" href="${N.pLink(p)}#buy">Buy now</a><a class="btn wa" target="_blank" href="${N.waLink(`Hi, I'm interested in ${p.name} (${p.live})`)}" aria-label="Enquire on WhatsApp">${ico.wa}</a></div>
      </div></article>`;
  };

  // scroll reveal
  N.reveal = (sel) => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.1 });
    document.querySelectorAll(sel).forEach((el, i) => { if (el.classList.contains("rv")) return; el.classList.add("rv"); el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  };
})();
