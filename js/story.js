// --- PENGANTAR DINAMIS (5 BAB SEJARAH) ---
const BAB_PENGANTAR = [
    {
        nomor: "01 / 05",
        era: "Masa Kejayaan (1655–1691)",
        badge: "Kedaulatan Blambangan",
        judul: "Prabu Tawangalun II",
        teks: "Memerintah pada 1655–1691, ia membawa Blambangan ke puncak kejayaan dan berupaya lepas dari tekanan Mataram dan Bali. Sekitar 1676 ia berhenti mengirim upeti ke Mataram. Setelah ia wafat pada September 1691, perang suksesi mengguncang kerajaan.",
        catatan: "Dari pusat pemerintahan di Macan Putih, Blambangan meneguhkan kemandirian politik di ujung timur Pulau Jawa."
    },
    {
        nomor: "02 / 05",
        era: "Bukti Spasial & Artefak",
        badge: "Jejak Fisik Ibu Kota",
        judul: "Reruntuhan Keraton",
        teks: "Sisa tembok bata (sebagian tanpa perekat) diduga mengelilingi ibu kota seluas sekitar 2,5 km². Di sekitarnya ditemukan bekas kanal, keramik (termasuk dari Dinasti Ming), gerabah, tulang hewan, dan logam. Alih fungsi lahan dan perburuan artefak telah menggerus banyak jejak.",
        catatan: "Setiap fragmen bata dan lapisan abu Gunung Raung setebal 10 cm menjadi penanda ruang yang menuntut pelestarian."
    },
    {
        nomor: "03 / 05",
        era: "Catatan Abad ke-19",
        badge: "Arsitektur Sakral",
        judul: "Candi Macan Putih",
        teks: "Sumber abad ke-19 menggambarkan candi berundak dari batu putih dengan relief bercorak Siwa, mirip Candi Sukuh. Kini candi itu tak lagi terlihat dan lokasi pastinya belum diketahui.",
        catatan: "Lukisan penjelajah dan arsip sejarah menjadi kunci untuk melacak kembali jejak bangunan suci yang hilang ini."
    },
    {
        nomor: "04 / 05",
        era: "Tradisi Lisan & Babad",
        badge: "Awal Mula Pembukaan",
        judul: "Petilasan",
        teks: "Menurut babad dan cerita warga, seusai bersemedi Tawangalun dituntun seekor macan putih melewati hutan Sudimara. Di tempat sang macan menghilang, keraton didirikan.",
        catatan: "Kisah petilasan merajut memori kolektif masyarakat dengan bentang alam Desa Macan Putih."
    },
    {
        nomor: "05 / 05",
        era: "Oktober 1691",
        badge: "Akhir Sebuah Periode",
        judul: "Plecutan",
        teks: "Namanya dikaitkan dengan mlecut atau mukso (menghilang). Babad Blambangan mencatat kremasi sang prabu pada 13 Oktober 1691, disertai ritual sati oleh ratusan perempuan.",
        catatan: "Plecutan menandai titik balik sejarah Blambangan setelah wafatnya Susuhunan Prabu Tawangalun II."
    }
];

const tabPengantar = document.querySelectorAll(".pengantar-tab");
const stageJudul = document.getElementById("stage-judul");
const stageTeks = document.getElementById("stage-teks");
const stageBadge = document.getElementById("stage-badge");
const stageCatatan = document.getElementById("stage-catatan");
const pengantarCounter = document.getElementById("pengantar-counter");
const pengantarEra = document.getElementById("pengantar-era");
const progressBar = document.getElementById("pengantar-progress-bar");
const stageBox = document.getElementById("pengantar-stage");
const btnPrevBab = document.getElementById("prev-bab");
const btnNextBab = document.getElementById("next-bab");

let babAktif = 0;

function tampilkanBabPengantar(index) {
    if (!BAB_PENGANTAR.length) return;
    babAktif = (index + BAB_PENGANTAR.length) % BAB_PENGANTAR.length;
    const item = BAB_PENGANTAR[babAktif];

    tabPengantar.forEach((tab, idx) => {
        const aktif = idx === babAktif;
        tab.classList.toggle("is-active", aktif);
        tab.setAttribute("aria-selected", aktif ? "true" : "false");
    });

    if (pengantarCounter) pengantarCounter.textContent = item.nomor;
    if (pengantarEra) pengantarEra.textContent = item.era;
    if (stageBadge) stageBadge.textContent = item.badge;
    if (stageJudul) stageJudul.textContent = item.judul;
    if (stageTeks) stageTeks.innerHTML = item.teks + '<a href="#ref-1"><sup>1</sup></a><a href="#ref-2"><sup>2</sup></a>';
    if (stageCatatan) stageCatatan.textContent = item.catatan;

    if (progressBar) {
        const persen = ((babAktif + 1) / BAB_PENGANTAR.length) * 100;
        progressBar.style.width = `${persen}%`;
    }

    if (stageBox) {
        stageBox.classList.remove("is-animating");
        void stageBox.offsetWidth;
        stageBox.classList.add("is-animating");
    }
}

tabPengantar.forEach((tab) => {
    tab.addEventListener("click", () => {
        const idx = Number(tab.dataset.bab || 0);
        tampilkanBabPengantar(idx);
    });
});

btnPrevBab?.addEventListener("click", () => tampilkanBabPengantar(babAktif - 1));
btnNextBab?.addEventListener("click", () => tampilkanBabPengantar(babAktif + 1));

tampilkanBabPengantar(0);

// Jembatan Pengantar -> Jelajah: tiap bab menuju perhentian terkait
const LANGKAH_PER_BAB = [0, 2, 0, 1, 5];
document.getElementById("lihat-di-peta")?.addEventListener("click", () => {
    document.querySelector(`#langkah .langkah[data-i="${LANGKAH_PER_BAB[babAktif]}"]`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
});

// --- CERITA BERGULIR (SCROLLYTELLING JELAJAH KERATON) ---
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
        prasasti: "Tulien Ngetan Ilingo Kawitane — Prabu Tawangalun, Putra Daerah Hang Bangun Keraton Macan Putih Gegelar Sesuhunan Blambangan",
        makna: "Bagi Banyuwangi, prasasti dan rawatan warga ini menegaskan bahwa akar sejarah, jati diri putra daerah, serta kesadaran 'eling kawitane' (ingat asal-usul) adalah fondasi kebanggaan dan arah melangkah ke masa depan.",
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

            const citra = L.tileLayer(
                "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
                { maxZoom: 20, maxNativeZoom: 18, attribution: "Tiles &copy; Esri" }
            ).addTo(peta);
            const jalan = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
                { maxZoom: 20, maxNativeZoom: 19, attribution: "&copy; OpenStreetMap" });
            L.control.layers({ "Esri Satelit": citra, "OpenStreetMap": jalan }).addTo(peta);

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
                if (l.prasasti) el.classList.add("langkah-monumen");
                el.dataset.i = String(i);

                const targetUtama = i ? situs[Number(l.no[0])] : null;
                const foto = targetUtama ? normalisasiPathFotoCerita(targetUtama.p?.Foto ?? targetUtama.p?.foto) : "";
                const altFoto = escapeTeksCerita(targetUtama?.p?.Nama || l.judul);

                const blokPrasasti = l.prasasti
                    ? `<blockquote class="prasasti-monumen">&ldquo;${escapeTeksCerita(l.prasasti)}&rdquo;</blockquote>`
                    : "";

                const blokMakna = l.makna
                    ? `<p class="makna-banyuwangi"><strong>Makna bagi Banyuwangi:</strong> ${escapeTeksCerita(l.makna)}</p>`
                    : "";

                el.innerHTML =
                    `<h3>${escapeTeksCerita(l.judul)}</h3>` +
                    `<p>${escapeTeksCerita(l.teks)}</p>` +
                    blokPrasasti +
                    blokMakna +
                    (foto ? `<img src="${escapeTeksCerita(foto)}" alt="${altFoto}" loading="lazy" onerror="this.remove()">` : "");

                wadahLangkah.appendChild(el);
            });

            const wadahRute = document.getElementById("rute-titik");
            LANGKAH.forEach((l, i) => {
                const b = document.createElement("button");
                b.type = "button";
                b.title = l.judul;
                b.setAttribute("aria-label", l.judul);
                b.addEventListener("click", () => wadahLangkah.children[i]
                    .scrollIntoView({ behavior: tenang ? "auto" : "smooth", block: "center" }));
                wadahRute?.appendChild(b);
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

                [...(wadahRute?.children || [])].forEach((b, n) => b.classList.toggle("aktif", n === i));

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

                    titik.getElement()?.classList.toggle("titik-aktif", aktif);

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