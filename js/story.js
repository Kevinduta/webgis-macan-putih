// Cerita bergulir: setiap langkah menggerakkan peta. Ubah teks/urutan di sini.
const LANGKAH = [
  { judul: "Sebuah ibu kota yang tersembunyi", teks: "Gulir ke bawah untuk menyusuri jejak Keraton Macan Putih. Garis putus-putus menghubungkan titik tembok dan tugu, sebagai garis bantu dan bukan denah asli.", no: [1,2,6,7,8,9,10,11] },
  { judul: "Bermula dari petilasan", teks: "Menurut tradisi tutur, seekor macan putih menuntun Tawangalun membuka hutan Sudimara.", no: [5] },
  { judul: "Tembok sisi utara", teks: "Sisa struktur bata di utara menjadi salah satu penanda batas keraton.", no: [2,1] },
  { judul: "Sisi timur dan selatan", teks: "Tembok dan tugu membantu kita membayangkan luasnya ibu kota.", no: [7,6,8,9] },
  { judul: "Mengawasi dari barat", teks: "Di luar tembok, menara intai berbentuk rumah pohon dipakai memantau musuh.", no: [12] },
  { judul: "Plecutan, akhir sebuah masa", teks: "Tempat ini dikaitkan dengan akhir riwayat Prabu Tawangalun II pada 1691.", no: [4] },
  { judul: "Ingatan yang dirawat", teks: "Monumen dan warga pengelola sejarah menjaga kisah ini tetap hidup.", no: [3,14] }
];

fetch("data/situs-sejarah-mp.geojson").then(r => r.json()).then(data => {
  const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const peta = L.map("map-cerita", { scrollWheelZoom: false, dragging: !L.Browser.mobile, zoomControl: false });
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 19, attribution: "Tiles &copy; Esri" }).addTo(peta);

  const situs = {};
  data.features.forEach(f => {
    const [lng, lat] = f.geometry.coordinates;
    const p = f.properties;
    situs[p.Nomor] = { p, titik: L.circleMarker([lat, lng]).bindTooltip(p.Nama).addTo(peta) };
  });
  L.polygon([1,2,6,7,8,9,10,11].map(n => situs[n].titik.getLatLng()),
    { color: "#fbbf24", weight: 3, dashArray: "8 6", fill: false, className: "garis-keraton", interactive: false }).addTo(peta);

  const wadah = document.getElementById("langkah");
  LANGKAH.forEach((l, i) => {
    const el = document.createElement("article");
    el.className = "langkah";
    el.dataset.i = i;
    const foto = i ? situs[l.no[0]].p.Foto : null;
    el.innerHTML = `<h3>${l.judul}</h3><p>${l.teks}</p>` +
      (foto ? `<img src="${foto}" alt="${situs[l.no[0]].p.Nama}" loading="lazy" onerror="this.remove()">` : "");
    wadah.appendChild(el);
  });

  function pilih(i) {
    const { no } = LANGKAH[i];
    wadah.querySelectorAll(".langkah").forEach((el, n) => el.classList.toggle("aktif", n === i));
    Object.values(situs).forEach(({ p, titik }) => {
      const aktif = no.includes(p.Nomor);
      titik.setStyle({ color: "#fff", weight: 2, fillColor: aktif ? "#e4572e" : "#14532d", fillOpacity: 0.95 }).setRadius(aktif ? 11 : 6);
    });
    const batas = L.latLngBounds(no.map(n => situs[n].titik.getLatLng()));
    peta.flyToBounds(batas, { padding: [50, 50], maxZoom: 17, duration: 1.4, animate: !tenang });
  }

  peta.fitBounds(L.latLngBounds(Object.values(situs).map(s => s.titik.getLatLng())));
  pilih(0);
  const hp = matchMedia("(max-width: 720px)").matches;
  const pengamat = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) pilih(Number(e.target.dataset.i));
  }), { rootMargin: hp ? "-70% 0px -28% 0px" : "-49% 0px -49% 0px" });
  wadah.querySelectorAll(".langkah").forEach(el => pengamat.observe(el));
}).catch(console.error);
