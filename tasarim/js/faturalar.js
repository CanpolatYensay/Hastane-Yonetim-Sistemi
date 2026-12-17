// Örnek hasta kayıtları

const hastalar = [
    { id: 1, ad: "Ahmet Yılmaz" },
    { id: 2, ad: "Ayşe Demir" },
    { id: 3, ad: "Mehmet Şahin" },
    { id: 4, ad: "Zeynep Aydın" }
];

// Örnek fatura kayıtları

let faturalar = [
    {
        id: 1,
        hasta_id: 1,
        tutar: 2500,
        durum: "Ödendi"
    },
    {
        id: 2,
        hasta_id: 2,
        tutar: 1500,
        durum: "Ödenmedi"
    },
    {
        id: 3,
        hasta_id: 3,
        tutar: 3500,
        durum: "Ödendi"
    },
    {
        id: 4,
        hasta_id: 4,
        tutar: 2000,
        durum: "Ödendi"
    },
    {
        id: 5,
        hasta_id: 1,
        tutar: 3000,
        durum: "Ödenmedi"
    }
];

let sonrakiId = 6;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("fatura-tablosu");
const arama = document.getElementById("fatura-arama");
const form = document.getElementById("fatura-formu");

const durumFiltre = document.getElementById("durum-filtre");

const faturaId = document.getElementById("fatura-id");
const faturaNo = document.getElementById("fatura-no");
const faturaHasta = document.getElementById("fatura-hasta");
const faturaTutar = document.getElementById("fatura-tutar");
const faturaDurum = document.getElementById("fatura-durum");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

const faturaModal = new bootstrap.Modal(
    document.getElementById("faturaModal")
);

const silModal = new bootstrap.Modal(
    document.getElementById("silModal")
);

// Hasta seçeneklerini oluştur

function secenekleriOlustur() {

    hastalar.forEach(hasta => {

        const secenek = document.createElement("option");

        secenek.value = hasta.id;
        secenek.textContent = hasta.ad;

        faturaHasta.appendChild(secenek);

    });

}

// Hasta adını bul

function hastaAdiBul(id) {

    return hastalar.find(hasta => hasta.id === id).ad;

}

// Fatura numarası oluştur

function faturaNumarasiOlustur(id) {

    return "F-" + String(id).padStart(3, "0");

}

// Para biçimlendirme

function paraBicimlendir(tutar) {

    return tutar.toLocaleString("tr-TR", {
        style: "currency",
        currency: "TRY",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}

// İstatistikleri güncelle

function istatistikleriGuncelle(liste) {

    // Hesaplamaları kuruş üzerinden yap

    const toplamKurus = faturalar.reduce(
        (toplam, fatura) =>
            toplam + Math.round(fatura.tutar * 100),
        0
    );

    const odenenKurus = faturalar
        .filter(fatura => fatura.durum === "Ödendi")
        .reduce(
            (toplam, fatura) =>
                toplam + Math.round(fatura.tutar * 100),
            0
        );

    const toplam = toplamKurus / 100;
    const odenen = odenenKurus / 100;
    const bekleyen = (toplamKurus - odenenKurus) / 100;

    const oran = toplamKurus > 0
        ? (odenenKurus / toplamKurus) * 100
        : 0;

    document.getElementById("toplam-tutar").textContent =
        paraBicimlendir(toplam);

    document.getElementById("odenen-tutar").textContent =
        paraBicimlendir(odenen);

    document.getElementById("bekleyen-tutar").textContent =
        paraBicimlendir(bekleyen);

    document.getElementById("tahsilat-orani").textContent =
        "%" + oran.toLocaleString("tr-TR", {
            maximumFractionDigits: 2
        });

    document.getElementById("tahsilat-ilerleme").style.width =
        oran + "%";

    document.getElementById("tahsilat-cubugu")
        .setAttribute("aria-valuenow", oran);

    document.getElementById("tahsilat-bilgisi").textContent =
        `Toplam ${paraBicimlendir(toplam)} tutarındaki faturanın ` +
        `${paraBicimlendir(odenen)} tutarı ödendi.`;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${faturalar.length} fatura kaydı gösteriliyor.`;

}

// Faturaları listele

function faturalariListele(liste = faturalar) {

    tablo.replaceChildren();

    liste.forEach(fatura => {

        const satir = document.createElement("tr");

        const bilgiler = [
            faturaNumarasiOlustur(fatura.id),
            hastaAdiBul(fatura.hasta_id),
            paraBicimlendir(fatura.tutar)
        ];

        bilgiler.forEach(bilgi => {

            const hucre = document.createElement("td");

            hucre.textContent = bilgi;

            satir.appendChild(hucre);

        });

        // Ödeme durumu etiketi

        const durumHucre = document.createElement("td");
        const durumEtiketi = document.createElement("span");

        durumEtiketi.className =
            fatura.durum === "Ödendi"
                ? "fatura-durum odendi"
                : "fatura-durum odenmedi";

        durumEtiketi.textContent = fatura.durum;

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
                faturaGoruntule(fatura.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () =>
                faturaDuzenle(fatura.id));

        islemHucre.querySelector(".sil")
            .addEventListener("click", () =>
                faturaSil(fatura.id));

        satir.appendChild(islemHucre);

        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">
                    Fatura kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Arama ve filtreleme

function faturaAra() {

    const kelime = arama.value.trim()
        .toLocaleLowerCase("tr-TR");

    const durum = durumFiltre.value;

    const sonuc = faturalar.filter(fatura => {

        const bilgiler = (
            faturaNumarasiOlustur(fatura.id) + " " +
            hastaAdiBul(fatura.hasta_id)
        ).toLocaleLowerCase("tr-TR");

        return bilgiler.includes(kelime) &&
            (!durum || fatura.durum === durum);

    });

    faturalariListele(sonuc);

}

arama.addEventListener("input", faturaAra);
durumFiltre.addEventListener("change", faturaAra);

// Filtreleri temizle

document.getElementById("filtre-temizle")
    .addEventListener("click", function () {

        arama.value = "";
        durumFiltre.value = "";

        faturaAra();

    });

// Form alanlarını ayarla

function alanlariAyarla(kilitli) {

    faturaHasta.disabled = kilitli;
    faturaTutar.readOnly = kilitli;
    faturaDurum.disabled = kilitli;

    kaydetDugmesi.hidden = kilitli;

    formHatasi.classList.add("d-none");

}

// Yeni fatura oluşturma

document.getElementById("yeni-fatura")
    .addEventListener("click", function () {

        form.reset();

        faturaId.value = "";

        faturaNo.value = faturaNumarasiOlustur(sonrakiId);

        faturaDurum.value = "Ödenmedi";

        modalBaslik.textContent = "Yeni Fatura";

        alanlariAyarla(false);

        faturaModal.show();

    });

// Fatura bilgilerini forma aktar

function formuDoldur(fatura) {

    faturaId.value = fatura.id;

    faturaNo.value = faturaNumarasiOlustur(fatura.id);

    faturaHasta.value = fatura.hasta_id;

    faturaTutar.value = fatura.tutar.toFixed(2);

    faturaDurum.value = fatura.durum;

}

// Fatura görüntüleme

function faturaGoruntule(id) {

    const fatura = faturalar.find(
        fatura => fatura.id === id
    );

    formuDoldur(fatura);

    modalBaslik.textContent = "Fatura Bilgileri";

    alanlariAyarla(true);

    faturaModal.show();

}

// Fatura düzenleme

function faturaDuzenle(id) {

    const fatura = faturalar.find(
        fatura => fatura.id === id
    );

    formuDoldur(fatura);

    modalBaslik.textContent = "Faturayı Düzenle";

    alanlariAyarla(false);

    faturaModal.show();

}

// Hata mesajı göster

function hataGoster(mesaj) {

    formHatasi.textContent = mesaj;

    formHatasi.classList.remove("d-none");

}

// Fatura ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    formHatasi.classList.add("d-none");

    const id = Number(faturaId.value);
    const hastaId = Number(faturaHasta.value);
    const tutar = Number(faturaTutar.value);
    const durum = faturaDurum.value;

    // Hasta kontrolü

    if (!hastalar.some(hasta => hasta.id === hastaId)) {

        hataGoster("Lütfen geçerli bir hasta seçiniz.");

        return;

    }

    // Fatura tutarı kontrolü

    if (
        faturaTutar.value === "" ||
        !Number.isFinite(tutar) ||
        tutar < 0 ||
        tutar > 99999999.99 ||
        !faturaTutar.validity.valid
    ) {

        hataGoster("Geçerli bir fatura tutarı giriniz.");

        return;

    }

    // Ödeme durumu kontrolü

    if (durum !== "Ödendi" && durum !== "Ödenmedi") {

        hataGoster("Geçerli bir ödeme durumu seçiniz.");

        return;

    }

    const faturaBilgileri = {
        id: id || sonrakiId++,
        hasta_id: hastaId,
        tutar: Math.round(tutar * 100) / 100,
        durum: durum
    };

    if (id) {

        const sira = faturalar.findIndex(
            fatura => fatura.id === id
        );

        faturalar[sira] = faturaBilgileri;

    } else {

        faturalar.push(faturaBilgileri);

    }

    faturaModal.hide();

    faturaAra();

});

// Fatura silme penceresi

function faturaSil(id) {

    silinecekId = id;

    const fatura = faturalar.find(
        fatura => fatura.id === id
    );

    document.getElementById("sil-mesaji").textContent =
        `${hastaAdiBul(fatura.hasta_id)} isimli hastanın ` +
        `${faturaNumarasiOlustur(id)} numaralı, ` +
        `${paraBicimlendir(fatura.tutar)} tutarındaki ` +
        `faturasını silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        faturalar = faturalar.filter(
            fatura => fatura.id !== silinecekId
        );

        silinecekId = null;

        silModal.hide();

        faturaAra();

    });

// Sayfa açıldığında çalıştır

secenekleriOlustur();
faturalariListele();