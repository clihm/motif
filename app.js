// Wallpaper data: add a new image file, then add one line here.
const WALLS = [
  ['dahlia','Crimson Dahlia','Flowers','Layered pink petals on deep plum.',320],
  ['mist','Morning Mist','Nature','Pale sun over misty blue ridges.',240],
  ['scales','Pastel Scales','Abstract','Soft overlapping circles in pastel tones.',280],
  ['leaves','Deep Leaves','Nature','A dense canopy of green leaves.',340],
  ['dunes','Sunset Dunes','Minimal','Warm layered hills under a low sun.',300],
  ['sunflower','Sunflower','Flowers','A bright bloom on black.',260],
  ['ocean','Ocean Waves','Minimal','Calm layers of blue.',340],
  ['galaxy','Midnight Galaxy','Space','A quiet night sky with soft violet and blue clouds.',270],
  ['blush','Blush Waves','Abstract','Gentle curves in shades of pink.',300],
  ['shore','Quiet Shore','Nature','Foam lines meeting warm sand.',330],
  ['aurora','Northern Sky','Space','Faint green and blue light among the stars.',260],
  ['dusk','Dusk Mountains','Nature','Purple peaks as the sun slips away.',300]
].map(([id, title, cat, text, h]) => ({ id, title, cat, text, h, src: id + '.jpg' }));

const SIZES = { Phone: [1080, 2400], Tablet: [1600, 2560], Desktop: [1920, 1080], '4K': [3840, 2160] };
const $ = s => document.querySelector(s);
const page = document.body.dataset.page;

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let favs = store.get('motif-favs', []);
document.documentElement.classList.toggle('dk', store.get('motif-dark', false));

function toast(msg) {
  $('#toast').textContent = msg;
  $('#toast').classList.add('show');
  setTimeout(() => $('#toast').classList.remove('show'), 2000);
}

const heart = w => {
  const on = favs.includes(w.id);
  return `<button class="heart" data-fav="${w.id}" aria-pressed="${on}" aria-label="Save ${w.title}">${on ? '♥' : '♡'}</button>`;
};
const card = (w, h = w.h) =>
  `<div class="card"><a href="detail.html?id=${w.id}"><img src="${w.src}" alt="${w.title}" style="height:${h}px" loading="lazy"></a>${heart(w)}</div>`;
const emptyState = (title, text) =>
  `<div class="empty"><span>♡</span><h2>${title}</h2><p>${text}</p><a class="b" href="index.html#gallery">Explore wallpapers</a></div>`;

// Header and mobile bar, shared by every page
$('#header').innerHTML = `
  <a class="logo" href="index.html">motif<b>.</b></a>
  <a href="index.html#gallery">Explore</a><a href="index.html#categories">Categories</a>
  <a href="favorites.html">Favorites</a><a href="settings.html">Settings</a>
  <input id="search" class="search" type="search" aria-label="Search wallpapers" placeholder="Search wallpapers">
  <button class="b" id="upload">Upload</button>`;

$('#bar').innerHTML = [['index.html','⌂','Home','home'],['favorites.html','♡','Favorites','favorites'],
  ['index.html#gallery','▦','Gallery',''],['settings.html','⚙','Settings','settings']]
  .map(([url, icon, label, id]) => `<a href="${url}" class="${id === page ? 'on' : ''}"><span>${icon}</span>${label}</a>`).join('');

$('#upload').onclick = () => toast('Uploads are coming soon');
$('#search').onkeydown = e => {
  if (e.key === 'Enter' && page !== 'home') location.href = 'index.html?q=' + encodeURIComponent(e.target.value) + '#gallery';
};

const app = $('#app');

if (page === 'home') {
  let cat = 'All';
  const search = $('#search');
  search.value = new URLSearchParams(location.search).get('q') || '';
  app.innerHTML = `
    <section class="hero"><img src="dusk.jpg" alt="Dusk mountains"><div>
      <h1>Fresh walls for every screen</h1><p>Free wallpapers for your phone, tablet and desktop.</p>
      <a class="b" href="#gallery">Explore wallpapers</a></div></section>
    <section class="body" id="gallery">
      <div class="tabs" id="categories">${['All','Nature','Abstract','Space','Flowers','Minimal']
        .map(c => `<button data-cat="${c}">${c}</button>`).join('')}</div>
      <div id="grid"></div></section>`;

  const draw = () => {
    const q = search.value.trim().toLowerCase();
    const list = WALLS.filter(w => (cat === 'All' || w.cat === cat) && (w.title + ' ' + w.cat).toLowerCase().includes(q));
    $('#grid').className = list.length ? 'mas' : '';
    $('#grid').innerHTML = list.map(w => card(w)).join('') || '<p>No wallpapers match. Try another word or category.</p>';
    document.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('on', b.dataset.cat === cat));
  };
  search.oninput = draw;
  $('#categories').onclick = e => { if (e.target.dataset.cat) { cat = e.target.dataset.cat; draw(); } };
  draw();
}

if (page === 'favorites') {
  let tab = 'Still';
  window.drawFavs = () => {
    const list = WALLS.filter(w => favs.includes(w.id));
    const content = tab === 'Live'
      ? emptyState('No live wallpapers yet', 'Live wallpapers are coming soon.')
      : list.length ? `<div class="mas">${list.map(w => card(w)).join('')}</div>`
      : emptyState('No favorites yet', 'Tap the heart on any wallpaper to save it here.');
    app.innerHTML = `<section class="body"><h1>Your favorites</h1><div class="tabs">${['Still','Live']
      .map(t => `<button data-tab="${t}" class="${t === tab ? 'on' : ''}">${t}</button>`).join('')}</div>${content}</section>`;
  };
  app.onclick = e => { if (e.target.dataset.tab) { tab = e.target.dataset.tab; drawFavs(); } };
  drawFavs();
}

if (page === 'detail') {
  const id = new URLSearchParams(location.search).get('id');
  const w = WALLS.find(x => x.id === id) || WALLS.find(x => x.id === 'galaxy');
  let size = 'Phone';
  document.title = w.title + ' | Motif';
  app.innerHTML = `<section class="detail"><img class="big" src="${w.src}" alt="${w.title}"><div class="st">
    <h1>${w.title}</h1><p>${w.text}</p><p><b>Choose a size</b></p>
    <div class="tabs" id="sizes">${Object.keys(SIZES).map(s => `<button data-size="${s}" class="${s === size ? 'on' : ''}">${s}</button>`).join('')}</div>
    <div class="tabs"><button class="b" id="download">Download</button>
      <button class="b o" data-fav="${w.id}" data-label aria-pressed="${favs.includes(w.id)}">${favs.includes(w.id) ? '♥ Saved' : '♡ Save'}</button></div>
    <p><b>More like this</b></p>
    <div class="more">${[...WALLS].filter(x => x.id !== w.id)
      .sort((a, b) => (b.cat === w.cat) - (a.cat === w.cat)).slice(0, 3).map(x => card(x, 220)).join('')}</div>
  </div></section>`;

  $('#sizes').onclick = e => {
    if (!e.target.dataset.size) return;
    size = e.target.dataset.size;
    document.querySelectorAll('[data-size]').forEach(b => b.classList.toggle('on', b.dataset.size === size));
  };

  // Crop the image to the chosen screen size, then save it
  $('#download').onclick = () => {
    const [width, height] = SIZES[size];
    const img = new Image();
    img.onload = () => {
      const c = Object.assign(document.createElement('canvas'), { width, height });
      const scale = Math.max(width / img.width, height / img.height);
      const dw = img.width * scale, dh = img.height * scale;
      c.getContext('2d').drawImage(img, (width - dw) / 2, (height - dh) / 2, dw, dh);
      try {
        c.toBlob(blob => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `motif-${w.id}-${width}x${height}.jpg`;
          a.click();
          toast('Download started');
        }, 'image/jpeg', 0.92);
      } catch { toast('Open the site online to download'); }
    };
    img.src = w.src;
  };
}

if (page === 'settings') {
  app.innerHTML = `<section class="body settings"><h1>Settings</h1><div>
    <div class="row"><span>Dark mode</span><button class="sw" id="dark" role="switch" aria-label="Dark mode" aria-checked="${store.get('motif-dark', false)}"></button></div>
    <div class="row"><span>Language</span><span>English</span></div>
    <button class="row" id="clear"><span>Clear favorites</span><span>›</span></button>
    <div class="row"><span>About Motif</span><span>Free wallpapers</span></div>
  </div></section>`;
  $('#dark').onclick = e => {
    const on = !store.get('motif-dark', false);
    store.set('motif-dark', on);
    document.documentElement.classList.toggle('dk', on);
    e.currentTarget.setAttribute('aria-checked', on);
  };
  $('#clear').onclick = () => { favs = []; store.set('motif-favs', favs); toast('Favorites cleared'); };
}

// Heart buttons on any page
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-fav]');
  if (!btn) return;
  const id = btn.dataset.fav;
  const on = !favs.includes(id);
  favs = on ? [...favs, id] : favs.filter(x => x !== id);
  store.set('motif-favs', favs);
  btn.setAttribute('aria-pressed', on);
  btn.textContent = 'label' in btn.dataset ? (on ? '♥ Saved' : '♡ Save') : (on ? '♥' : '♡');
  toast(on ? 'Added to favorites' : 'Removed from favorites');
  if (page === 'favorites') drawFavs();
});
