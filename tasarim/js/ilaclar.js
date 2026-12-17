// Örnek ilaç kayıtları

let ilaclar = [
    { id: 1, ad: "Parasetamol", stok: 120 },
    { id: 2, ad: "Amoksisilin", stok: 85 },
    { id: 3, ad: "İbuprofen", stok: 65 },
    { id: 4, ad: "Pantoprazol", stok: 100 },
    { id: 5, ad: "Metformin", stok: 10 },
    { id: 6, ad: "Loratadin", stok: 0 }
];

const kritikStokSiniri = 10;

let sonrakiId = 7;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("ilac-tablosu");
const arama = document.getElementById("ilac-arama");
const form = document.getElementById("ilac-formu");

const stokFiltre = document.getElementById("stok-filtre");

const ilacId = document.getElementById("ilac-id");
const ilacAdi = document.getElementById("ilac-adi");
const ilacStok = document.getElementById("ilac-stok");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

const ilacModal = new bootstrap.Modal(
    document.getElementById("ilacModal")
);

const silModal = new bootstrap.Modal(
    document.getElementById("silModal")
);

// Stok durumunu belirle

function stokDurumuBul(stok) {

    if (stok === 0) {
        return "yok";
    }

    if (stok <= kritikStokSiniri) {
        return "dusuk";
    }

    return "yeterli";

}

// İstatistikleri güncelle

function istatistikleriGuncelle(liste) {

    document.getElementById("toplam-ilac").textContent =
        ilaclar.length;

    document.getElementById("toplam-stok").textContent =
        ilaclar.reduce(
            (toplam, ilac) => toplam + ilac.stok, 0
        ).toLocaleString("tr-TR");

    document.getElementById("kritik-stok").textContent =
        ilaclar.filter(
            ilac => ilac.stok <= kritikStokSiniri
        ).length;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${ilaclar.length} ilaç kaydı gösteriliyor.`;

}

// İlaçları listele

function ilaclariListele(liste = ilaclar) {

    tablo.replaceChildren();

    liste.forEach(ilac => {

        const satir = document.createElement("tr");

        const bilgiler = [
            ilac.id,
            ilac.ad,
            ilac.stok + " adet"
        ];

        bilgiler.forEach(bilgi => {

            const hucre = document.createElement("td");

            hucre.textContent = bilgi;

            satir.appendChild(hucre);

        });

        // Stok durumu

        const durumHucre = document.createElement("td");
        const durumEtiketi = document.createElement("span");

        const durum = stokDurumuBul(ilac.stok);

        durumEtiketi.className = "stok-durum " + durum;

        if (durum === "yok") {
            durumEtiketi.textContent = "Stok Yok";
        } else if (durum === "dusuk") {
            durumEtiketi.textContent = "Düşük Stok";
        } else {
            durumEtiketi.textContent = "Yeterli Stok";
        }

        durumHucre.appendChild(durumEtiketi);
        satir.appendChild(durumHucre);

        // İşlem butonları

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
            .addEventListener("click", () =>
                ilacGoruntule(ilac.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () =>
                ilacDuzenle(ilac.id));

        islemHucre.querySelector(".sil")
            .addEventListener("click", () =>
                ilacSil(ilac.id));

        satir.appendChild(islemHucre);
        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">
                    İlaç kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Arama ve filtreleme

function ilacAra() {

    const kelime = arama.value.trim().toLocaleLowerCase("tr-TR");
    const durum = stokFiltre.value;

    const sonuc = ilaclar.filter(ilac =>

        ilac.ad.toLocaleLowerCase("tr-TR").includes(kelime) &&

        (!durum || stokDurumuBul(ilac.stok) === durum)

    );

    ilaclariListele(sonuc);

}

arama.addEventListener("input", ilacAra);
stokFiltre.addEventListener("change", ilacAra);

// Filtreleri temizle

document.getElementById("filtre-temizle")
    .addEventListener("click", function () {

        arama.value = "";
        stokFiltre.value = "";

        ilacAra();

    });

// Form alanlarını ayarla

function alanlariAyarla(kilitli) {

    ilacAdi.readOnly = kilitli;
    ilacStok.readOnly = kilitli;

    kaydetDugmesi.hidden = kilitli;

    formHatasi.classList.add("d-none");

}

// Yeni ilaç oluşturma

document.getElementById("yeni-ilac")
    .addEventListener("click", function () {

        form.reset();

        ilacId.value = "";
        ilacStok.value = 0;

        modalBaslik.textContent = "Yeni İlaç";

        alanlariAyarla(false);

        ilacModal.show();

    });

// İlaç bilgilerini forma aktar

function formuDoldur(ilac) {

    ilacId.value = ilac.id;
    ilacAdi.value = ilac.ad;
    ilacStok.value = ilac.stok;

}

// İlaç görüntüleme

function ilacGoruntule(id) {

    const ilac = ilaclar.find(
        ilac => ilac.id === id
    );

    formuDoldur(ilac);

    modalBaslik.textContent = "İlaç Bilgileri";

    alanlariAyarla(true);

    ilacModal.show();

}

// İlaç düzenleme

function ilacDuzenle(id) {

    const ilac = ilaclar.find(
        ilac => ilac.id === id
    );

    formuDoldur(ilac);

    modalBaslik.textContent = "İlacı Düzenle";

    alanlariAyarla(false);

    ilacModal.show();

}

// İlaç ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    const id = Number(ilacId.value);
    const ad = ilacAdi.value.trim();
    const stok = Number(ilacStok.value);

    // İlaç adı kontrolü

    if (ad.length === 0) {

        formHatasi.textContent =
            "İlaç adı boş bırakılamaz.";

        formHatasi.classList.remove("d-none");

        return;

    }

    // Stok miktarı kontrolü

    if (
        ilacStok.value === "" ||
        !Number.isInteger(stok) ||
        stok < 0 ||
        stok > 2147483647
    ) {

        formHatasi.textContent =
            "Geçerli bir stok miktarı giriniz.";

        formHatasi.classList.remove("d-none");

        return;

    }

    // Aynı isimde ilaç kontrolü

    const ayniIlac = ilaclar.some(ilac =>

        ilac.ad.toLocaleLowerCase("tr-TR") ===
        ad.toLocaleLowerCase("tr-TR") &&

        ilac.id !== id

    );

    if (ayniIlac) {

        formHatasi.textContent =
            "Bu isimde bir ilaç zaten kayıtlıdır.";

        formHatasi.classList.remove("d-none");

        return;

    }

    const ilacBilgileri = {
        id: id || sonrakiId++,
        ad: ad,
        stok: stok
    };

    if (id) {

        const sira = ilaclar.findIndex(
            ilac => ilac.id === id
        );

        ilaclar[sira] = ilacBilgileri;

    } else {

        ilaclar.push(ilacBilgileri);

    }

    ilacModal.hide();

    ilacAra();

});

// İlaç silme penceresi

function ilacSil(id) {

    silinecekId = id;

    const ilac = ilaclar.find(
        ilac => ilac.id === id
    );

    document.getElementById("sil-mesaji").textContent =
        `${ilac.ad} isimli ilacı silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        ilaclar = ilaclar.filter(
            ilac => ilac.id !== silinecekId
        );

        silinecekId = null;

        silModal.hide();

        ilacAra();

    });

// Sayfa açıldığında çalıştır

ilaclariListele();