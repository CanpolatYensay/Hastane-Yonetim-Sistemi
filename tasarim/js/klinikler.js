// Örnek klinik kayıtları

let klinikler = [
    { id: 1, ad: "Kardiyoloji Kliniği" },
    { id: 2, ad: "Dahiliye Kliniği" },
    { id: 3, ad: "Nöroloji Kliniği" },
    { id: 4, ad: "Ortopedi Kliniği" },
    { id: 5, ad: "Genel Cerrahi Kliniği" },
    { id: 6, ad: "Çocuk Sağlığı Kliniği" }
];

let sonrakiId = 7;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("klinik-tablosu");
const arama = document.getElementById("klinik-arama");
const form = document.getElementById("klinik-formu");

const klinikModal = new bootstrap.Modal(
    document.getElementById("klinikModal")
);

const silModal = new bootstrap.Modal(
    document.getElementById("silModal")
);

const klinikId = document.getElementById("klinik-id");
const klinikAd = document.getElementById("klinik-ad");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

// İstatistikleri güncelle

function istatistikleriGuncelle(liste) {

    document.getElementById("toplam-klinik").textContent =
        klinikler.length;

    document.getElementById("listelenen-klinik").textContent =
        liste.length;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${klinikler.length} klinik kaydı gösteriliyor.`;

}

// Klinik listeleme

function klinikleriListele(liste = klinikler) {

    tablo.replaceChildren();

    liste.forEach(klinik => {

        const satir = document.createElement("tr");

        const bilgiler = [
            klinik.id,
            klinik.ad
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
            .addEventListener("click", () => klinikGoruntule(klinik.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () => klinikDuzenle(klinik.id));

        islemHucre.querySelector(".sil")
            .addEventListener("click", () => klinikSil(klinik.id));

        satir.appendChild(islemHucre);

        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="3" class="text-center text-muted py-4">
                    Klinik kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Klinik arama

function klinikAra() {

    const kelime = arama.value.trim().toLocaleLowerCase("tr-TR");

    const sonuc = klinikler.filter(klinik =>
        klinik.ad.toLocaleLowerCase("tr-TR").includes(kelime)
    );

    klinikleriListele(sonuc);

}

arama.addEventListener("input", klinikAra);

// Form alanlarını ayarla

function alanlariAyarla(kilitli) {

    klinikAd.readOnly = kilitli;

    kaydetDugmesi.hidden = kilitli;

    formHatasi.classList.add("d-none");

}

// Yeni klinik ekleme

document.getElementById("yeni-klinik")
    .addEventListener("click", function () {

        form.reset();

        klinikId.value = "";

        modalBaslik.textContent = "Yeni Klinik Ekle";

        alanlariAyarla(false);

        klinikModal.show();

    });

// Klinik görüntüleme

function klinikGoruntule(id) {

    const klinik = klinikler.find(klinik => klinik.id === id);

    klinikId.value = klinik.id;
    klinikAd.value = klinik.ad;

    modalBaslik.textContent = "Klinik Bilgileri";

    alanlariAyarla(true);

    klinikModal.show();

}

// Klinik düzenleme

function klinikDuzenle(id) {

    const klinik = klinikler.find(klinik => klinik.id === id);

    klinikId.value = klinik.id;
    klinikAd.value = klinik.ad;

    modalBaslik.textContent = "Klinik Bilgilerini Düzenle";

    alanlariAyarla(false);

    klinikModal.show();

}

// Klinik ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    const id = Number(klinikId.value);
    const ad = klinikAd.value.trim();

    if (!ad) {

        formHatasi.textContent = "Klinik adı boş bırakılamaz.";

        formHatasi.classList.remove("d-none");

        return;

    }

    const mevcut = klinikler.some(klinik =>
        klinik.ad.toLocaleLowerCase("tr-TR") ===
        ad.toLocaleLowerCase("tr-TR") &&
        klinik.id !== id
    );

    if (mevcut) {

        formHatasi.textContent =
            "Bu isimde bir klinik zaten kayıtlı.";

        formHatasi.classList.remove("d-none");

        return;

    }

    const klinikBilgileri = {
        id: id || sonrakiId++,
        ad: ad
    };

    if (id) {

        const sira = klinikler.findIndex(
            klinik => klinik.id === id
        );

        klinikler[sira] = klinikBilgileri;

    } else {

        klinikler.push(klinikBilgileri);

    }

    klinikModal.hide();

    klinikAra();

});

// Klinik silme penceresi

function klinikSil(id) {

    silinecekId = id;

    const klinik = klinikler.find(klinik => klinik.id === id);

    document.getElementById("sil-mesaji").textContent =
        `${klinik.ad} kaydını silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        klinikler = klinikler.filter(
            klinik => klinik.id !== silinecekId
        );

        silinecekId = null;

        silModal.hide();

        klinikAra();

    });

// Sayfa açıldığında çalıştır

klinikleriListele();