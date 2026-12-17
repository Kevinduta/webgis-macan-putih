// Cerita bergulir: setiap langkah menggerakkan peta. Ubah teks/urutan di sini.
const LANGKAH = [
    {
        judul: "Sebuah ibu kota yang tersembunyi",
        teks: "Gulir ke bawah untuk menyusuri jejak Keraton Macan Putih. Garis putus-putus menghubungkan titik tembok dan tugu, sebagai garis bantu dan bukan denah asli.",
        no: [1, 2, 6, 7, 8, 9, 10, 11]
    },
    {
        judul: "Bermula dari petilasan",
        teks: "Menurut tradisi tutur, seekor macan putih menuntun Tawangalun membuka hutan Sudimara.",
        no: [5]
    },
    {
        judul: "Tembok sisi utara",
        teks: "Sisa struktur bata di utara menjadi salah satu penanda batas keraton.",
        no: [2, 1]
    },
    {
        judul: "Sisi timur dan selatan",
        teks: "Tembok dan tugu membantu kita membayangkan luasnya ibu kota.",
        no: [7, 6, 8, 9]
    },
    {
        judul: "Mengawasi dari barat",
        teks: "Di luar tembok, menara intai berbentuk rumah pohon dipakai memantau musuh.",
        no: [12]
    },
    {
        judul: "Plecutan, akhir sebuah masa",
        teks: "Tempat ini dikaitkan dengan akhir riwayat Prabu Tawangalun II pada 1691.",
        no: [4]
    },
    {
        judul: "Ingatan yang dirawat",
        teks: "Monumen dan warga pengelola sejarah menjaga kisah ini tetap hidup.",
        no: [3, 14]
    }
];

function normalisasiPathFotoCerita(rawFoto) {
    const bersih = String(rawFoto ?? "").trim();
    if (!bersih || bersih.toUpperCase() === "NULL") return "";
    const normal = bersih.replace(/\\/g, "/").replace(/^\/+/, "");
    return normal.startsWith("img/") ? normal : `img/${normal}`;
}

function escapeTeksCerita(nilai) {
    return String(nilai ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

const wadahLangkah = document.getElementById("langkah");
const seksiJelajah = document.getElementById("jelajah");

if (wadahLangkah && typeof L !== "undefined") {
    fetch("data/situs-sejarah-mp.geojson")
        .then((r) => {
            if (!r.ok) throw new Error(`Gagal memuat GeoJSON cerita (${r.status})`);
            return r.json();
        })
        .then((data) => {
            const tenang = matchMedia("(prefers-reduced-motion: reduce)").matches;
            const peta = L.map("map-cerita", {
                scrollWheelZoom: false,
                dragging: !L.Browser.mobile,
                zoomControl: false
            }).setView([-8.272618, 114.290264], 15);

            L.tileLayer(
                "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
                { maxZoom: 19, attribution: "Tiles &copy; Esri" }
            ).addTo(peta);

            const situs = {};
            const semuaLatLng = [];

            (data.features || []).forEach((f) => {
                if (!f.geometry || !Array.isArray(f.geometry.coordinates)) return;
                const coords = f.geometry.type === "MultiPoint"
                    ? f.geometry.coordinates[0]
                    : f.geometry.coordinates;
                if (!Array.isArray(coords) || coords.length < 2) return;

                const [lng, lat] = coords;
                const p = f.properties || {};
                const nomor = Number(p.Nomor ?? p.No);
                const nama = p.Nama || "Situs";
                const titik = L.circleMarker([lat, lng], {
                    radius: 6,
                    color: "#fff",
                    weight: 2,
                    fillColor: "#14532d",
                    fillOpacity: 0.95
                })
                    .bindTooltip(escapeTeksCerita(nama))
                    .addTo(peta);

                semuaLatLng.push([lat, lng]);
                if (!Number.isNaN(nomor)) {
                    situs[nomor] = { p, nomor, titik };
                }
            });

            const titikPoligon = [1, 2, 6, 7, 8, 9, 10, 11]
                .map((n) => situs[n]?.titik?.getLatLng())
                .filter(Boolean);

            if (titikPoligon.length >= 3) {
                L.polygon(titikPoligon, {
                    color: "#fbbf24",
                    weight: 3,
                    dashArray: "8 6",
                    fill: false,
                    className: "garis-keraton",
                    interactive: false
                }).addTo(peta);
            }

            wadahLangkah.innerHTML = "";

            LANGKAH.forEach((l, i) => {
                const el = document.createElement("article");
                el.className = i === 0 ? "langkah aktif" : "langkah";
                el.dataset.i = String(i);

                const targetUtama = i ? situs[Number(l.no[0])] : null;
                const foto = targetUtama ? normalisasiPathFotoCerita(targetUtama.p?.Foto ?? targetUtama.p?.foto) : "";
                const altFoto = escapeTeksCerita(targetUtama?.p?.Nama || l.judul);

                el.innerHTML =
                    `<h3>${escapeTeksCerita(l.judul)}</h3><p>${escapeTeksCerita(l.teks)}</p>` +
                    (foto ? `<img src="${escapeTeksCerita(foto)}" alt="${altFoto}" loading="lazy" onerror="this.remove()">` : "");

                wadahLangkah.appendChild(el);
            });

            let indeksAktifTerakhir = -1;

            function pilih(i, langsung = false) {
                const langkahAktif = LANGKAH[i];
                if (!langkahAktif) return;

                peta.invalidateSize();
                indeksAktifTerakhir = i;

                const daftarNo = langkahAktif.no.map(Number);
                wadahLangkah.querySelectorAll(".langkah").forEach((el, n) => {
                    el.classList.toggle("aktif", n === i);
                });

                const latLngAktif = [];
                Object.values(situs).forEach(({ nomor, titik }) => {
                    const aktif = daftarNo.includes(nomor);
                    titik
                        .setStyle({
                            color: "#fff",
                            weight: 2,
                            fillColor: aktif ? "#e4572e" : "#14532d",
                            fillOpacity: 0.95
                        })
                        .setRadius(aktif ? 11 : 6);

                    if (aktif) {
                        latLngAktif.push(titik.getLatLng());
                    }
                });

                if (latLngAktif.length > 0) {
                    const batas = L.latLngBounds(latLngAktif);
                    if (langsung || tenang) {
                        peta.fitBounds(batas, { padding: [50, 50], maxZoom: 17 });
                    } else {
                        peta.flyToBounds(batas, {
                            padding: [50, 50],
                            maxZoom: 17,
                            duration: 1.2
                        });
                    }
                } else if (semuaLatLng.length > 0) {
                    peta.fitBounds(L.latLngBounds(semuaLatLng), { padding: [30, 30] });
                }
            }

            pilih(0, true);

            const hp = matchMedia("(max-width: 720px)").matches;
            const pengamat = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const idx = Number(entry.target.dataset.i);
                        if (!Number.isNaN(idx) && idx !== indeksAktifTerakhir) {
                            pilih(idx);
                        }
                    });
                },
                { rootMargin: hp ? "-65% 0px -25% 0px" : "-45% 0px -45% 0px" }
            );

            wadahLangkah.querySelectorAll(".langkah").forEach((el) => pengamat.observe(el));

            window.addEventListener("resize", () => {
                peta.invalidateSize();
            });

            if (seksiJelajah) {
                const pengamatSeksi = new IntersectionObserver(
                    (entries) => {
                        entries.forEach((entry) => {
                            if (entry.isIntersecting) {
                                peta.invalidateSize();
                            }
                        });
                    },
                    { threshold: 0.05 }
                );
                pengamatSeksi.observe(seksiJelajah);
            }
        })
        .catch((err) => {
            console.error(err);
            wadahLangkah.innerHTML =
                `<article class="langkah aktif"><h3>Jelajah Keraton</h3><p>Peta cerita belum dapat dimuat. Pastikan file <code>data/situs-sejarah-mp.geojson</code> dapat diakses.</p></article>`;
        });
}