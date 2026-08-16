/* ==========================================================
   MOTIF — Wallpaper data
   ========================================================== */

const WALLPAPERS = [
  { id: "w01", title: "Amber Ridge", photographer: "Kojo Mensah", category: "Nature", img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=80", w: 1200, h: 1500, downloads: 4210, tags: ["mountains", "sunset", "warm"] },
  { id: "w02", title: "Concrete Bloom", photographer: "Lena Voss", category: "Architecture", img: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=80", w: 1200, h: 900, downloads: 2870, tags: ["brutalist", "shadow", "grey"] },
  { id: "w03", title: "Deep Field", photographer: "Ravi Patel", category: "Space", img: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&q=80", w: 1200, h: 1600, downloads: 6120, tags: ["stars", "galaxy", "night"] },
  { id: "w04", title: "Soft Noise", photographer: "Ada Nwosu", category: "Abstract", img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1200&q=80", w: 1200, h: 1200, downloads: 1980, tags: ["gradient", "grain", "pastel"] },
  { id: "w05", title: "Low Tide", photographer: "Marcus Lindqvist", category: "Nature", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80", w: 1200, h: 800, downloads: 3340, tags: ["ocean", "minimal", "blue"] },
  { id: "w06", title: "Stacked Glass", photographer: "Yuki Tanaka", category: "Architecture", img: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&q=80", w: 1200, h: 1500, downloads: 2210, tags: ["skyline", "reflection", "blue"] },
  { id: "w07", title: "Orbit Line", photographer: "Ravi Patel", category: "Space", img: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=1200&q=80", w: 1200, h: 1600, downloads: 5430, tags: ["planet", "dark", "minimal"] },
  { id: "w08", title: "Clay Fields", photographer: "Amina Diallo", category: "Textures", img: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1200&q=80", w: 1200, h: 900, downloads: 1670, tags: ["terracotta", "pattern", "warm"] },
  { id: "w09", title: "Slow Fade", photographer: "Ada Nwosu", category: "Gradient", img: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1200&q=80", w: 1200, h: 1500, downloads: 3980, tags: ["gradient", "purple", "smooth"] },
  { id: "w10", title: "Bare Canopy", photographer: "Kojo Mensah", category: "Nature", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80", w: 1200, h: 1600, downloads: 2960, tags: ["forest", "moody", "green"] },
  { id: "w11", title: "Split Level", photographer: "Lena Voss", category: "Architecture", img: "https://images.unsplash.com/photo-1493397212122-2b85dda8106b?w=1200&q=80", w: 1200, h: 1200, downloads: 1540, tags: ["stairs", "geometry", "shadow"] },
  { id: "w12", title: "Static Field", photographer: "Marcus Lindqvist", category: "Textures", img: "https://images.unsplash.com/photo-1533158307587-828f0a76ef53?w=1200&q=80", w: 1200, h: 900, downloads: 990, tags: ["noise", "monochrome", "grain"] },
  { id: "w13", title: "Halo Ring", photographer: "Ravi Patel", category: "Space", img: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=1200&q=80", w: 1200, h: 1500, downloads: 4780, tags: ["nebula", "purple", "dark"] },
  { id: "w14", title: "Dune Line", photographer: "Amina Diallo", category: "Nature", img: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200&q=80", w: 1200, h: 800, downloads: 2130, tags: ["desert", "minimal", "sand"] },
  { id: "w15", title: "Wet Ink", photographer: "Ada Nwosu", category: "Abstract", img: "https://images.unsplash.com/photo-1508614999368-9260051292e5?w=1200&q=80", w: 1200, h: 1600, downloads: 3410, tags: ["fluid", "dark", "blue"] },
  { id: "w16", title: "Grid Shadow", photographer: "Yuki Tanaka", category: "Architecture", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80", w: 1200, h: 1500, downloads: 1820, tags: ["lines", "minimal", "grey"] },
  { id: "w17", title: "Ember Glass", photographer: "Marcus Lindqvist", category: "Gradient", img: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=1200&q=80", w: 1200, h: 900, downloads: 2650, tags: ["warm", "smooth", "orange"] },
  { id: "w18", title: "Cold Front", photographer: "Yuki Tanaka", category: "Nature", img: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200&q=80", w: 1200, h: 1600, downloads: 3760, tags: ["snow", "mountains", "cold"] }
];

const CATEGORIES = [...new Set(WALLPAPERS.map(w => w.category))];

function getWallpaperById(id) {
  return WALLPAPERS.find(w => w.id === id);
}

function formatDownloads(n) {
  return n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(n);
}
