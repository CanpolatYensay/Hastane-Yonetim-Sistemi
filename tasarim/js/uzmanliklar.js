// Örnek uzmanlık kayıtları

let uzmanliklar = [
    { id: 1, ad: "Kardiyoloji" },
    { id: 2, ad: "İç Hastalıkları" },
    { id: 3, ad: "Nöroloji" },
    { id: 4, ad: "Ortopedi ve Travmatoloji" },
    { id: 5, ad: "Genel Cerrahi" },
    { id: 6, ad: "Çocuk Sağlığı ve Hastalıkları" }
];

let sonrakiId = 7;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("uzmanlik-tablosu");
const arama = document.getElementById("uzmanlik-arama");
const form = document.getElementById("uzmanlik-formu");

const uzmanlikModal = new bootstrap.Modal(
    document.getElementById("uzmanlikModal")
);

const silModal = new bootstrap.Modal(
    document.getElementById("silModal")
);

const uzmanlikId = document.getElementById("uzmanlik-id");
const uzmanlikAd = document.getElementById("uzmanlik-ad");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

// İstatistikleri güncelle

function istatistikleriGuncelle(liste) {

    document.getElementById("toplam-uzmanlik").textContent =
        uzmanliklar.length;

    document.getElementById("listelenen-uzmanlik").textContent =
        liste.length;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${uzmanliklar.length} uzmanlık kaydı gösteriliyor.`;

}

// Uzmanlık listeleme

function uzmanliklariListele(liste = uzmanliklar) {

    tablo.replaceChildren();

    liste.forEach(uzmanlik => {

        const satir = document.createElement("tr");

        const bilgiler = [
            uzmanlik.id,
            uzmanlik.ad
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
            .addEventListener("click", () => uzmanlikGoruntule(uzmanlik.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () => uzmanlikDuzenle(uzmanlik.id));

        islemHucre.querySelector(".sil")
            .addEventListener("click", () => uzmanlikSil(uzmanlik.id));

        satir.appendChild(islemHucre);

        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="3" class="text-center text-muted py-4">
                    Uzmanlık kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Uzmanlık arama

function uzmanlikAra() {

    const kelime = arama.value.trim().toLocaleLowerCase("tr-TR");

    const sonuc = uzmanliklar.filter(uzmanlik =>
        uzmanlik.ad.toLocaleLowerCase("tr-TR").includes(kelime)
    );

    uzmanliklariListele(sonuc);

}

arama.addEventListener("input", uzmanlikAra);

// Form alanlarını ayarla

function alanlariAyarla(kilitli) {

    uzmanlikAd.readOnly = kilitli;

    kaydetDugmesi.hidden = kilitli;

    formHatasi.classList.add("d-none");

}

// Yeni uzmanlık ekleme

document.getElementById("yeni-uzmanlik")
    .addEventListener("click", function () {

        form.reset();

        uzmanlikId.value = "";

        modalBaslik.textContent = "Yeni Uzmanlık Ekle";

        alanlariAyarla(false);

        uzmanlikModal.show();

    });

// Uzmanlık görüntüleme

function uzmanlikGoruntule(id) {

    const uzmanlik = uzmanliklar.find(
        uzmanlik => uzmanlik.id === id
    );

    uzmanlikId.value = uzmanlik.id;
    uzmanlikAd.value = uzmanlik.ad;

    modalBaslik.textContent = "Uzmanlık Bilgileri";

    alanlariAyarla(true);

    uzmanlikModal.show();

}

// Uzmanlık düzenleme

function uzmanlikDuzenle(id) {

    const uzmanlik = uzmanliklar.find(
        uzmanlik => uzmanlik.id === id
    );

    uzmanlikId.value = uzmanlik.id;
    uzmanlikAd.value = uzmanlik.ad;

    modalBaslik.textContent = "Uzmanlık Bilgilerini Düzenle";

    alanlariAyarla(false);

    uzmanlikModal.show();

}

// Uzmanlık ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    const id = Number(uzmanlikId.value);
    const ad = uzmanlikAd.value.trim();

    if (!ad) {

        formHatasi.textContent =
            "Uzmanlık adı boş bırakılamaz.";

        formHatasi.classList.remove("d-none");

        return;

    }

    const mevcut = uzmanliklar.some(uzmanlik =>
        uzmanlik.ad.toLocaleLowerCase("tr-TR") ===
        ad.toLocaleLowerCase("tr-TR") &&
        uzmanlik.id !== id
    );

    if (mevcut) {

        formHatasi.textContent =
            "Bu isimde bir uzmanlık zaten kayıtlı.";

        formHatasi.classList.remove("d-none");

        return;

    }

    const uzmanlikBilgileri = {
        id: id || sonrakiId++,
        ad: ad
    };

    if (id) {

        const sira = uzmanliklar.findIndex(
            uzmanlik => uzmanlik.id === id
        );

        uzmanliklar[sira] = uzmanlikBilgileri;

    } else {

        uzmanliklar.push(uzmanlikBilgileri);

    }

    uzmanlikModal.hide();

    uzmanlikAra();

});

// Uzmanlık silme penceresi

function uzmanlikSil(id) {

    silinecekId = id;

    const uzmanlik = uzmanliklar.find(
        uzmanlik => uzmanlik.id === id
    );

    document.getElementById("sil-mesaji").textContent =
        `${uzmanlik.ad} uzmanlığını silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        uzmanliklar = uzmanliklar.filter(
            uzmanlik => uzmanlik.id !== silinecekId
        );

        silinecekId = null;

        silModal.hide();

        uzmanlikAra();

    });

// Sayfa açıldığında çalıştır

uzmanliklariListele();