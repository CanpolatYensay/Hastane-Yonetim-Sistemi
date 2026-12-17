// Örnek klinik kayıtları

const klinikler = [
    { id: 1, ad: "Kardiyoloji Kliniği" },
    { id: 2, ad: "Dahiliye Kliniği" },
    { id: 3, ad: "Nöroloji Kliniği" },
    { id: 4, ad: "Ortopedi Kliniği" },
    { id: 5, ad: "Genel Cerrahi Kliniği" },
    { id: 6, ad: "Çocuk Sağlığı Kliniği" }
];

// Örnek uzmanlık kayıtları

const uzmanliklar = [
    { id: 1, ad: "Kardiyoloji" },
    { id: 2, ad: "İç Hastalıkları" },
    { id: 3, ad: "Nöroloji" },
    { id: 4, ad: "Ortopedi ve Travmatoloji" },
    { id: 5, ad: "Genel Cerrahi" },
    { id: 6, ad: "Çocuk Sağlığı ve Hastalıkları" }
];

// Örnek doktor kayıtları

let doktorlar = [
    {
        id: 1,
        ad: "Ali",
        soyad: "Kaya",
        uzmanlik_id: 1,
        klinik_id: 1
    },
    {
        id: 2,
        ad: "Elif",
        soyad: "Çelik",
        uzmanlik_id: 2,
        klinik_id: 2
    },
    {
        id: 3,
        ad: "Murat",
        soyad: "Akın",
        uzmanlik_id: 3,
        klinik_id: 3
    },
    {
        id: 4,
        ad: "Selin",
        soyad: "Yıldız",
        uzmanlik_id: 4,
        klinik_id: 4
    }
];

let sonrakiId = 5;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("doktor-tablosu");
const arama = document.getElementById("doktor-arama");
const form = document.getElementById("doktor-formu");

const doktorModal = new bootstrap.Modal(
    document.getElementById("doktorModal")
);

const silModal = new bootstrap.Modal(
    document.getElementById("silModal")
);

const doktorId = document.getElementById("doktor-id");
const doktorAd = document.getElementById("doktor-ad");
const doktorSoyad = document.getElementById("doktor-soyad");
const doktorUzmanlik = document.getElementById("doktor-uzmanlik");
const doktorKlinik = document.getElementById("doktor-klinik");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

// Klinik ve uzmanlık seçimlerini oluştur

function secenekleriOlustur() {

    klinikler.forEach(klinik => {

        const secenek = document.createElement("option");

        secenek.value = klinik.id;
        secenek.textContent = klinik.ad;

        doktorKlinik.appendChild(secenek);

    });

    uzmanliklar.forEach(uzmanlik => {

        const secenek = document.createElement("option");

        secenek.value = uzmanlik.id;
        secenek.textContent = uzmanlik.ad;

        doktorUzmanlik.appendChild(secenek);

    });

}

// Klinik adını bul

function klinikAdiBul(id) {

    return klinikler.find(klinik => klinik.id === id).ad;

}

// Uzmanlık adını bul

function uzmanlikAdiBul(id) {

    return uzmanliklar.find(uzmanlik => uzmanlik.id === id).ad;

}

// İstatistik kartlarını güncelle

function istatistikleriGuncelle(liste) {

    document.getElementById("toplam-doktor").textContent =
        doktorlar.length;

    document.getElementById("toplam-klinik").textContent =
        new Set(doktorlar.map(doktor => doktor.klinik_id)).size;

    document.getElementById("toplam-uzmanlik").textContent =
        new Set(doktorlar.map(doktor => doktor.uzmanlik_id)).size;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${doktorlar.length} doktor kaydı gösteriliyor.`;

}

// Doktorları listele

function doktorlariListele(liste = doktorlar) {

    tablo.replaceChildren();

    liste.forEach(doktor => {

        const satir = document.createElement("tr");

        const bilgiler = [
            doktor.id,
            "Dr. " + doktor.ad + " " + doktor.soyad,
            uzmanlikAdiBul(doktor.uzmanlik_id),
            klinikAdiBul(doktor.klinik_id)
        ];

        bilgiler.forEach(bilgi => {

            const hucre = document.createElement("td");

            hucre.textContent = bilgi;

            satir.appendChild(hucre);

        });

        const islemHucre = document.createElement("td");

        islemHucre.innerHTML = `
            <div class="islem-butonlari">

                <button type="button"
                        class="goruntule"
                        title="Görüntüle"
                        aria-label="Görüntüle">
                    <i class="bi bi-eye"></i>
                </button>

                <button type="button"
                        class="duzenle"
                        title="Düzenle"
                        aria-label="Düzenle">
                    <i class="bi bi-pencil-square"></i>
                </button>

                <button type="button"
                        class="sil"
                        title="Sil"
                        aria-label="Sil">
                    <i class="bi bi-trash"></i>
                </button>

            </div>
        `;

        islemHucre.querySelector(".goruntule")
            .addEventListener("click", () => doktorGoruntule(doktor.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () => doktorDuzenle(doktor.id));

        islemHucre.querySelector(".sil")
            .addEventListener("click", () => doktorSil(doktor.id));

        satir.appendChild(islemHucre);

        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">
                    Doktor kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Doktor arama

function doktorAra() {

    const kelime = arama.value.trim().toLocaleLowerCase("tr-TR");

    const sonuc = doktorlar.filter(doktor => {

        const bilgiler = [
            doktor.ad,
            doktor.soyad,
            uzmanlikAdiBul(doktor.uzmanlik_id),
            klinikAdiBul(doktor.klinik_id)
        ].join(" ").toLocaleLowerCase("tr-TR");

        return bilgiler.includes(kelime);

    });

    doktorlariListele(sonuc);

}

arama.addEventListener("input", doktorAra);

// Form alanlarını ayarla

function alanlariAyarla(kilitli) {

    doktorAd.readOnly = kilitli;
    doktorSoyad.readOnly = kilitli;

    doktorUzmanlik.disabled = kilitli;
    doktorKlinik.disabled = kilitli;

    kaydetDugmesi.hidden = kilitli;

    formHatasi.classList.add("d-none");

}

// Yeni doktor ekleme

document.getElementById("yeni-doktor")
    .addEventListener("click", function () {

        form.reset();

        doktorId.value = "";

        modalBaslik.textContent = "Yeni Doktor Ekle";

        alanlariAyarla(false);

        doktorModal.show();

    });

// Doktor bilgilerini forma aktar

function formuDoldur(doktor) {

    doktorId.value = doktor.id;
    doktorAd.value = doktor.ad;
    doktorSoyad.value = doktor.soyad;
    doktorUzmanlik.value = doktor.uzmanlik_id;
    doktorKlinik.value = doktor.klinik_id;

}

// Doktor görüntüleme

function doktorGoruntule(id) {

    const doktor = doktorlar.find(doktor => doktor.id === id);

    formuDoldur(doktor);

    modalBaslik.textContent = "Doktor Bilgileri";

    alanlariAyarla(true);

    doktorModal.show();

}

// Doktor düzenleme

function doktorDuzenle(id) {

    const doktor = doktorlar.find(doktor => doktor.id === id);

    formuDoldur(doktor);

    modalBaslik.textContent = "Doktor Bilgilerini Düzenle";

    alanlariAyarla(false);

    doktorModal.show();

}

// Doktor ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    const id = Number(doktorId.value);
    const ad = doktorAd.value.trim();
    const soyad = doktorSoyad.value.trim();

    if (!ad || !soyad) {

        formHatasi.textContent =
            "Ad ve soyad alanları boş bırakılamaz.";

        formHatasi.classList.remove("d-none");

        return;

    }

    const doktorBilgileri = {
        id: id || sonrakiId++,
        ad: ad,
        soyad: soyad,
        uzmanlik_id: Number(doktorUzmanlik.value),
        klinik_id: Number(doktorKlinik.value)
    };

    if (id) {

        const sira = doktorlar.findIndex(
            doktor => doktor.id === id
        );

        doktorlar[sira] = doktorBilgileri;

    } else {

        doktorlar.push(doktorBilgileri);

    }

    doktorModal.hide();

    doktorAra();

});

// Doktor silme penceresi

function doktorSil(id) {

    silinecekId = id;

    const doktor = doktorlar.find(doktor => doktor.id === id);

    document.getElementById("sil-mesaji").textContent =
        `Dr. ${doktor.ad} ${doktor.soyad} isimli doktoru silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        doktorlar = doktorlar.filter(
            doktor => doktor.id !== silinecekId
        );

        silinecekId = null;

        silModal.hide();

        doktorAra();

    });

// Sayfa açıldığında çalıştır

secenekleriOlustur();
doktorlariListele();