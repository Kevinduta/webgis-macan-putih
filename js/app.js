// --- SLIDER HERO LUKISAN SEJARAH ---
const DATA_SLIDE_HERO = [
    {
        caption: "Lukisan Candi Macan Putih oleh Johannes Müller, 1859",
        alt: "Lukisan Candi Macan Putih oleh Johannes Müller, 1859"
    },
    {
        caption: "Lukisan reruntuhan Candi Macan Putih oleh Johannes Müller, 1859",
        alt: "Lukisan reruntuhan Candi Macan Putih oleh Johannes Müller, 1859"
    },
    {
        caption: "Lukisan Candi Macan Putih karya A.J. Payen, 1839",
        alt: "Lukisan Candi Macan Putih karya A.J. Payen, 1839"
    },
    {
        caption: "Lukisan reruntuhan Candi Macan Putih oleh seorang litografer Eropa, 1850",
        alt: "Lukisan ini dilukis oleh seorang litografer Eropa yang mendampingi Asisten Residen Banyuwangi saat mengunjungi reruntuhan Candi Macan Putih tahun 1850"
    }
];

const elemenSlide = document.querySelectorAll(".hero-slide");
const elemenDot = document.querySelectorAll(".hero-dot");
const elemenCaption = document.getElementById("hero-caption");
const tombolPrev = document.getElementById("prev-slide");
const tombolNext = document.getElementById("next-slide");

let indeksSlideAktif = 0;
let timerSlider = null;

function tampilkanSlide(indexBaru) {
    indeksSlideAktif = (indexBaru + elemenSlide.length) % elemenSlide.length;

    elemenSlide.forEach((slide, idx) => {
        slide.classList.toggle("is-active", idx === indeksSlideAktif);
    });

    elemenDot.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === indeksSlideAktif);
    });

    if (elemenCaption && DATA_SLIDE_HERO[indeksSlideAktif]) {
        elemenCaption.textContent = DATA_SLIDE_HERO[indeksSlideAktif].caption;
    }
}

function mulaiAutoSlide() {
    clearInterval(timerSlider);
    timerSlider = setInterval(() => {
        tampilkanSlide(indeksSlideAktif + 1);
    }, 6000);
}

if (tombolPrev) {
    tombolPrev.addEventListener("click", () => {
        tampilkanSlide(indeksSlideAktif - 1);
        mulaiAutoSlide();
    });
}

if (tombolNext) {
    tombolNext.addEventListener("click", () => {
        tampilkanSlide(indeksSlideAktif + 1);
        mulaiAutoSlide();
    });
}

elemenDot.forEach((dot) => {
    dot.addEventListener("click", () => {
        const targetIdx = Number(dot.dataset.slide || 0);
        tampilkanSlide(targetIdx);
        mulaiAutoSlide();
    });
});

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) mulaiAutoSlide();

// --- PETA LEAFLET (OPENSTREETMAP + ESRI SATELIT + GEOJSON + KONTROL PETA) ---
const map = L.map("map", { maxZoom: 20, scrollWheelZoom: true }).setView([-8.272618, 114.290264], 15);

// Pane khusus agar batas desa & dusun selalu di belakang titik situs sejarah
map.createPane("paneBatasDesa");
map.getPane("paneBatasDesa").style.zIndex = "410";

map.createPane("paneBatasDusun");
map.getPane("paneBatasDusun").style.zIndex = "420";

map.createPane("paneSitusSejarah");
map.getPane("paneSitusSejarah").style.zIndex = "450";

const osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 20,
    maxNativeZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
});

const esriSatelit = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 20,
    maxNativeZoom: 18,
    attribution: "Tiles &copy; Esri"
});

esriSatelit.addTo(map);

const layerSitusSejarah = L.layerGroup().addTo(map);
const layerBatasDusun = L.layerGroup();
const layerBatasDesa = L.layerGroup();

L.control.layers(
    {
        "OpenStreetMap": osm,
        "Esri Satelit": esriSatelit
    },
    {
        "Situs Sejarah Macan Putih": layerSitusSejarah,
        "Batas Dusun Macan Putih": layerBatasDusun,
        "Batas Desa Banyuwangi": layerBatasDesa
    }
).addTo(map);

// Skala grafis metrik (meter & kilometer)
L.control.scale({
    imperial: false,
    metric: true,
    position: "bottomright"
}).addTo(map);

// Kontrol kursor koordinat (Lat / Lng)
const koordinatControl = L.control({ position: "bottomright" });
koordinatControl.onAdd = function () {
    const div = L.DomUtil.create("div", "koordinat-peta");
    div.textContent = "Lat: -8.272618 | Lng: 114.290264";
    L.DomEvent.disableClickPropagation(div);
    return div;
};
koordinatControl.addTo(map);

map.on("mousemove", (e) => {
    const el = document.querySelector(".koordinat-peta");
    if (el) {
        el.textContent = `Lat: ${e.latlng.lat.toFixed(6)} | Lng: ${e.latlng.lng.toFixed(6)}`;
    }
});

// Fungsi zoom ke seluruh layer yang sedang aktif
function zoomKeSeluruhLayer() {
    const semuaLayer = [];
    if (map.hasLayer(layerSitusSejarah)) {
        daftarSitus.forEach(({ layer }) => semuaLayer.push(layer));
    }
    if (map.hasLayer(layerBatasDusun)) {
        layerBatasDusun.eachLayer((l) => semuaLayer.push(l));
    }
    if (map.hasLayer(layerBatasDesa)) {
        layerBatasDesa.eachLayer((l) => semuaLayer.push(l));
    }

    if (semuaLayer.length > 0) {
        const bounds = L.featureGroup(semuaLayer).getBounds();
        if (bounds.isValid()) {
            map.fitBounds(bounds, { padding: [30, 30] });
            return;
        }
    }
    map.setView([-8.272618, 114.290264], 15);
}

// Kontrol tombol Reset View di pojok kiri atas
const resetViewControl = L.control({ position: "topleft" });
resetViewControl.onAdd = function () {
    const container = L.DomUtil.create("div", "leaflet-bar leaflet-control");
    const btn = L.DomUtil.create("a", "reset-view-btn", container);
    btn.href = "#";
    btn.title = "Tampilkan seluruh wilayah layer aktif";
    btn.setAttribute("role", "button");
    btn.setAttribute("aria-label", "Reset tampilan peta ke layer aktif");
    btn.innerHTML = "&#8634;";

    L.DomEvent.on(btn, "click", (e) => {
        L.DomEvent.preventDefault(e);
        L.DomEvent.stopPropagation(e);
        zoomKeSeluruhLayer();
    });

    return container;
};
resetViewControl.addTo(map);

// Legenda peta (mengikuti layer aktif)
const legendaControl = L.control({ position: "bottomleft" });
legendaControl.onAdd = function () {
    const div = L.DomUtil.create("div", "legenda-peta");
    div.innerHTML = `
        <h3>Legenda</h3>
        <div class="legenda-item" data-layer="situs" ${map.hasLayer(layerSitusSejarah) ? "" : "hidden"}>
            <span class="simbol-titik" aria-hidden="true"></span>
            <span>Situs Sejarah Macan Putih</span>
        </div>
        <div class="legenda-item" data-layer="dusun" ${map.hasLayer(layerBatasDusun) ? "" : "hidden"}>
            <span class="simbol-garis-dusun" aria-hidden="true"></span>
            <span>Batas Dusun Macan Putih</span>
        </div>
        <div class="legenda-item" data-layer="desa" ${map.hasLayer(layerBatasDesa) ? "" : "hidden"}>
            <span class="simbol-garis-desa" aria-hidden="true"></span>
            <span>Batas Desa Banyuwangi</span>
        </div>
    `;
    L.DomEvent.disableClickPropagation(div);
    return div;
};
legendaControl.addTo(map);

map.on("overlayadd overlayremove", (e) => {
    const kunci =
        e.layer === layerSitusSejarah ? "situs" :
        e.layer === layerBatasDusun ? "dusun" :
        e.layer === layerBatasDesa ? "desa" : null;
    if (!kunci) return;
    const item = document.querySelector(`.legenda-item[data-layer="${kunci}"]`);
    if (item) item.hidden = e.type === "overlayremove";
});

const tabelBody = document.getElementById("tabel-situs-body");

function escapeHTML(nilai) {
    return String(nilai ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

const inputCariSitus = document.getElementById("cari-situs");
const tombolResetCari = document.getElementById("reset-cari-situs");
const pesanCari = document.getElementById("pesan-cari");
let daftarSitus = [];
let sudahFitAwal = false;

// --- MODAL PREVIEW FOTO (GALERI + POPUP PETA) ---
const wadahGaleri = document.getElementById("galeri-dokumentasi");
const jumlahFotoGaleri = 62;
const ekstensiGaleri = "jpg";

const modalFoto = document.getElementById("modal-foto");
const imgModalFoto = document.getElementById("img-modal-foto");
const captionModalFoto = document.getElementById("caption-modal-foto");
const btnTutupModal = document.getElementById("tutup-modal-foto");
const btnPrevModal = document.getElementById("prev-modal-foto");
const btnNextModal = document.getElementById("next-modal-foto");

const CAPTION_GALERI = {};

const fotoGaleri = [];
const fotoSitus = [];
let daftarFotoAktif = fotoGaleri;
let indeksFotoModal = 0;

function perbaruiModalFoto(idx) {
    if (!daftarFotoAktif.length) return;
    indeksFotoModal = (idx + daftarFotoAktif.length) % daftarFotoAktif.length;
    const item = daftarFotoAktif[indeksFotoModal];
    imgModalFoto.src = item.src;
    imgModalFoto.alt = item.label;
    captionModalFoto.textContent = `${item.label} (${indeksFotoModal + 1} / ${daftarFotoAktif.length})`;
}

function bukaModalFoto(idx) {
    if (!modalFoto) return;
    perbaruiModalFoto(idx);
    modalFoto.hidden = false;
    document.body.style.overflow = "hidden";
}

function bukaModalFotoLangsung(src, label) {
    if (!modalFoto || !src) return;
    daftarFotoAktif = fotoSitus;
    const idxAda = fotoSitus.findIndex((item) => item.src === src);
    if (idxAda >= 0) {
        bukaModalFoto(idxAda);
        return;
    }
    imgModalFoto.src = src;
    imgModalFoto.alt = label;
    captionModalFoto.textContent = label;
    modalFoto.hidden = false;
    document.body.style.overflow = "hidden";
}

function tutupModalFoto() {
    if (!modalFoto) return;
    modalFoto.hidden = true;
    imgModalFoto.src = "";
    document.body.style.overflow = "";
}

function aturVisibilitasMarker(layer, tampil) {
    if (typeof layer.setStyle === "function") {
        layer.setStyle({
            opacity: tampil ? 1 : 0,
            fillOpacity: tampil ? 0.92 : 0
        });
    }
    if (layer._path) {
        layer._path.style.pointerEvents = tampil ? "auto" : "none";
    }
    if (!tampil && layer.isPopupOpen && layer.isPopupOpen()) {
        layer.closePopup();
    }
}

function muatSitusGeoJSON(url) {
    fetch(url)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Gagal memuat ${url} (status ${response.status})`);
            }
            return response.json();
        })
        .then((geojsonData) => {
            layerSitusSejarah.clearLayers();
            if (tabelBody) {
                tabelBody.innerHTML = "";
            }

            const geoLayer = L.geoJSON(geojsonData, {
                pointToLayer: (feature, latlng) => {
                    return L.circleMarker(latlng, {
                        pane: "paneSitusSejarah",
                        radius: 8,
                        fillColor: "#14532d",
                        color: "#ffffff",
                        weight: 2,
                        opacity: 1,
                        fillOpacity: 0.92
                    });
                },
                onEachFeature: (feature, layer) => {
                    const props = feature.properties || {};
                    const nomor = props.No ?? props.Nomor ?? "";
                    const nama = props.Nama ?? "-";
                    const jenis = props.Jenis ?? "-";

                    const rawDeskripsi = String(props.Deskripsi ?? "").trim();
                    const deskripsi = rawDeskripsi.toUpperCase() === "NULL" ? "" : rawDeskripsi;

                    const rawFoto = String(props.Foto ?? props.foto ?? "").trim();
                    const foto = rawFoto.toUpperCase() === "NULL" ? "" : rawFoto;
                    const fotoBersih = foto.replace(/\\/g, "/").replace(/^\/+/, "");
                    const pathFoto = fotoBersih
                        ? (fotoBersih.startsWith("img/") ? fotoBersih : `img/${fotoBersih}`)
                        : "";

                    const elemenFoto = pathFoto
                        ? `<button type="button" class="popup-foto-btn" data-foto-src="${escapeHTML(pathFoto)}" data-foto-label="${escapeHTML(`Foto ${nama}`)}" aria-label="Perbesar foto ${escapeHTML(nama)}">` +
                            `<img src="${escapeHTML(pathFoto)}" alt="Foto ${escapeHTML(nama)}" class="popup-foto" loading="lazy" onerror="this.closest('.popup-foto-btn').style.display='none'">` +
                            `<span class="popup-foto-hint">Klik foto untuk pratinjau penuh</span>` +
                          `</button>`
                        : "";

                    if (pathFoto) fotoSitus.push({ src: pathFoto, label: `Foto ${nama}` });

                    layer.bindPopup(
                        `<div class="popup-situs">` +
                            elemenFoto +
                            `<strong>${escapeHTML(nama)}</strong>` +
                            (nomor !== "" ? `<br>No: ${escapeHTML(nomor)}` : "") +
                            `<br>Jenis: ${escapeHTML(jenis)}` +
                            (deskripsi ? `<br><span class="popup-desc">${escapeHTML(deskripsi)}</span>` : "") +
                        `</div>`,
                        { maxWidth: 280, minWidth: 240, autoPanPadding: [24, 24] }
                    );

                    if (!tabelBody) return;

                    const tr = document.createElement("tr");
                    tr.style.cursor = "pointer";
                    tr.tabIndex = 0;
                    tr.innerHTML = `
                        <td>${escapeHTML(nomor)}</td>
                        <td>${escapeHTML(nama)}</td>
                        <td>${escapeHTML(jenis)}</td>
                        <td>${escapeHTML(deskripsi)}</td>
                    `;

                    function sorotBaris() {
                        tabelBody.querySelectorAll("tr").forEach((baris) => {
                            baris.classList.remove("aktif-baris");
                        });
                        tr.classList.add("aktif-baris");
                    }

                    function fokusKeTitikDiPeta() {
                        const seksiPeta = document.getElementById("peta");
                        if (seksiPeta) {
                            seksiPeta.scrollIntoView({ behavior: "smooth", block: "start" });
                        }

                        setTimeout(() => {
                            if (layer.getLatLng) {
                                map.setView(layer.getLatLng(), Math.max(map.getZoom(), 16));
                            } else if (layer.getBounds && layer.getBounds().isValid()) {
                                map.fitBounds(layer.getBounds(), { padding: [30, 30] });
                            }
                            layer.openPopup();
                        }, 350);
                    }

                    tr.addEventListener("click", () => {
                        sorotBaris();
                        fokusKeTitikDiPeta();
                    });

                    tr.addEventListener("keydown", (e) => {
                        if (e.key !== "Enter" && e.key !== " ") return;
                        e.preventDefault();
                        tr.click();
                    });

                    layer.on("click", sorotBaris);
                    tr.dataset.index = String(tabelBody.children.length);
                    tabelBody.appendChild(tr);
                }
            });

            geoLayer.addTo(layerSitusSejarah);

            daftarSitus = [];
            geoLayer.eachLayer((layer) => {
                const props = layer.feature?.properties || {};
                const teksCari = [
                    props.No ?? props.Nomor ?? "",
                    props.Nama ?? "",
                    props.Jenis ?? "",
                    props.Deskripsi ?? ""
                ].join(" ").toLowerCase();

                const barisTabel = tabelBody?.querySelector(`tr[data-index="${daftarSitus.length}"]`) || null;
                daftarSitus.push({ layer, teksCari, barisTabel });
            });

            if (!sudahFitAwal && geoLayer.getBounds().isValid()) {
                map.fitBounds(geoLayer.getBounds(), { padding: [30, 30] });
                sudahFitAwal = true;
            }

            terapkanFilterSitus(inputCariSitus ? inputCariSitus.value : "");
        })
        .catch((err) => {
            console.error(err);
        });
}

document.addEventListener("click", (e) => {
    const tombolFotoPopup = e.target.closest(".popup-foto-btn");
    if (!tombolFotoPopup) return;
    e.preventDefault();
    e.stopPropagation();
    const src = tombolFotoPopup.getAttribute("data-foto-src") || "";
    const label = tombolFotoPopup.getAttribute("data-foto-label") || "Pratinjau foto situs";
    bukaModalFotoLangsung(src, label);
}, true);

function muatBatasGeoJSON(url, targetGroup, gayaGaris, buatPopup, namaPane = "paneBatasDusun") {
    fetch(url)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`Gagal memuat ${url} (status ${response.status})`);
            }
            return response.json();
        })
        .then((geojsonData) => {
            targetGroup.clearLayers();

            const batasLayer = L.geoJSON(geojsonData, {
                pane: namaPane,
                style: gayaGaris,
                onEachFeature: (feature, layer) => {
                    const props = feature.properties || {};
                    const isiPopup = buatPopup(props);
                    if (isiPopup) {
                        layer.bindPopup(isiPopup);
                    }
                    if (typeof layer.bringToBack === "function") {
                        layer.bringToBack();
                    }
                }
            });

            batasLayer.addTo(targetGroup);
        })
        .catch((err) => {
            console.error(err);
        });
}

muatSitusGeoJSON("data/situs-sejarah-mp.geojson");

muatBatasGeoJSON(
    "data/batas-dusun-mp.geojson",
    layerBatasDusun,
    {
        color: "#d97706",
        weight: 2,
        dashArray: "6 4",
        fillColor: "#f59e0b",
        fillOpacity: 0.08
    },
    (props) => {
        const idDusun = props.Id ?? props.id ?? "";
        const namaDusun = props.Dusun ?? props.dusun ?? "Dusun";
        return `<strong>Dusun: ${escapeHTML(namaDusun)}</strong>` +
            (idDusun !== "" ? `<br>ID: ${escapeHTML(idDusun)}` : "");
    },
    "paneBatasDusun"
);

muatBatasGeoJSON(
    "data/batas-desa-bwi.geojson",
    layerBatasDesa,
    {
        color: "#1d4ed8",
        weight: 2.5,
        fillColor: "#3b82f6",
        fillOpacity: 0.05
    },
    (props) => {
        const namaObjek = props.NAMAOBJ ?? props.namaobj ?? "Batas Wilayah";
        return `<strong>${escapeHTML(namaObjek)}</strong>`;
    },
    "paneBatasDesa"
);

function terapkanFilterSitus(kataKunci) {
    const query = String(kataKunci || "").trim().toLowerCase();
    const hasilCocok = [];

    daftarSitus.forEach(({ layer, teksCari, barisTabel }) => {
        const cocok = !query || teksCari.includes(query);

        aturVisibilitasMarker(layer, cocok);
        if (cocok) {
            hasilCocok.push(layer);
        }

        if (barisTabel) {
            barisTabel.style.display = cocok ? "" : "none";
        }
    });

    if (pesanCari) {
        pesanCari.hidden = !(query && daftarSitus.length > 0 && hasilCocok.length === 0);
    }

    if (query && hasilCocok.length === 1) {
        const target = hasilCocok[0];
        if (target.getLatLng) {
            map.setView(target.getLatLng(), Math.max(map.getZoom(), 16));
        }
        target.openPopup();
    }
}

if (inputCariSitus) {
    inputCariSitus.addEventListener("input", (event) => {
        terapkanFilterSitus(event.target.value);
    });
}

if (tombolResetCari && inputCariSitus) {
    tombolResetCari.addEventListener("click", () => {
        inputCariSitus.value = "";
        terapkanFilterSitus("");
        inputCariSitus.focus();
    });
}

if (wadahGaleri) {
    const fragmentGaleri = document.createDocumentFragment();

    for (let i = 1; i <= jumlahFotoGaleri; i++) {
        const nomorUrut = String(i).padStart(2, "0");
        const namaFile = `galeri-${nomorUrut}.${ekstensiGaleri}`;
        const jalurFoto = `galeri/${namaFile}`;
        const captionKustom = CAPTION_GALERI[i] || CAPTION_GALERI[nomorUrut];
        const labelFoto = (captionKustom && String(captionKustom).trim())
            ? String(captionKustom).trim()
            : `Dokumentasi KKN, foto ${i}`;

        const tombol = document.createElement("button");
        tombol.type = "button";
        tombol.className = "galeri-btn";
        tombol.setAttribute("aria-label", `Lihat pratinjau ${labelFoto}`);

        const img = document.createElement("img");
        img.src = jalurFoto;
        img.alt = labelFoto;
        img.loading = "lazy";

        const posisiDiDaftar = fotoGaleri.length;
        fotoGaleri.push({ src: jalurFoto, label: labelFoto });

        img.addEventListener("error", () => {
            tombol.style.display = "none";
        });

        tombol.addEventListener("click", () => {
            daftarFotoAktif = fotoGaleri;
            bukaModalFoto(posisiDiDaftar);
        });

        tombol.appendChild(img);
        fragmentGaleri.appendChild(tombol);
    }

    wadahGaleri.appendChild(fragmentGaleri);
}

btnTutupModal?.addEventListener("click", tutupModalFoto);
btnPrevModal?.addEventListener("click", () => perbaruiModalFoto(indeksFotoModal - 1));
btnNextModal?.addEventListener("click", () => perbaruiModalFoto(indeksFotoModal + 1));

modalFoto?.addEventListener("click", (e) => {
    if (e.target === modalFoto) tutupModalFoto();
});

document.addEventListener("keydown", (e) => {
    if (!modalFoto || modalFoto.hidden) return;
    if (e.key === "Escape") tutupModalFoto();
    if (e.key === "ArrowLeft") perbaruiModalFoto(indeksFotoModal - 1);
    if (e.key === "ArrowRight") perbaruiModalFoto(indeksFotoModal + 1);
});

// Legenda & koordinat menyingkir saat popup terbuka
map.on("popupopen", () => map.getContainer().classList.add("ada-popup"));
map.on("popupclose", () => map.getContainer().classList.remove("ada-popup"));

// Menu aktif mengikuti posisi gulir + garis progres baca
const tautanNav = [...document.querySelectorAll(".topbar a")];
function perbaruiNav() {
    let aktif = null;
    tautanNav.forEach((t) => {
        const s = document.querySelector(t.getAttribute("href"));
        if (s && s.getBoundingClientRect().top <= window.innerHeight * 0.4) aktif = t;
    });
    tautanNav.forEach((t) => {
        const baru = t === aktif;
        if (baru && !t.classList.contains("active")) t.scrollIntoView({ inline: "center", block: "nearest" });
        t.classList.toggle("active", baru);
    });
    const total = document.documentElement.scrollHeight - window.innerHeight;
    document.querySelector(".topbar").style.setProperty("--baca", total > 0 ? window.scrollY / total : 0);
}
window.addEventListener("scroll", perbaruiNav, { passive: true });
perbaruiNav();
