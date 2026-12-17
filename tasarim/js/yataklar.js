// Örnek klinik kayıtları

const klinikler = [
    { id: 1, ad: "Kardiyoloji Kliniği" },
    { id: 2, ad: "Dahiliye Kliniği" },
    { id: 3, ad: "Nöroloji Kliniği" },
    { id: 4, ad: "Ortopedi Kliniği" },
    { id: 5, ad: "Genel Cerrahi Kliniği" },
    { id: 6, ad: "Çocuk Sağlığı Kliniği" }
];

// Örnek yatak kayıtları

let yataklar = [
    { id: 1, klinik_id: 1, durum: "Dolu" },
    { id: 2, klinik_id: 1, durum: "Boş" },
    { id: 3, klinik_id: 2, durum: "Boş" },
    { id: 4, klinik_id: 2, durum: "Dolu" },
    { id: 5, klinik_id: 3, durum: "Boş" },
    { id: 6, klinik_id: 4, durum: "Dolu" },
    { id: 7, klinik_id: 5, durum: "Boş" },
    { id: 8, klinik_id: 6, durum: "Boş" }
];

let sonrakiId = 9;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("yatak-tablosu");
const arama = document.getElementById("yatak-arama");
const form = document.getElementById("yatak-formu");

const klinikFiltre = document.getElementById("klinik-filtre");
const durumFiltre = document.getElementById("durum-filtre");

const yatakId = document.getElementById("yatak-id");
const yatakNo = document.getElementById("yatak-no");
const yatakKlinik = document.getElementById("yatak-klinik");
const yatakDurum = document.getElementById("yatak-durum");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

const yatakModal = new bootstrap.Modal(
    document.getElementById("yatakModal")
);

const silModal = new bootstrap.Modal(
    document.getElementById("silModal")
);

// Klinik seçeneklerini oluştur

function secenekleriOlustur() {

    klinikler.forEach(klinik => {

        const secenek = document.createElement("option");

        secenek.value = klinik.id;
        secenek.textContent = klinik.ad;

        yatakKlinik.appendChild(secenek);
        klinikFiltre.appendChild(secenek.cloneNode(true));

    });

}

// Klinik adını bul

function klinikAdiBul(id) {

    return klinikler.find(klinik => klinik.id === id).ad;

}

// Yatak numarası oluştur

function yatakNumarasiOlustur(id) {

    return "Y-" + String(id).padStart(3, "0");

}

// İstatistikleri güncelle

function istatistikleriGuncelle(liste) {

    const toplam = yataklar.length;

    const dolu = yataklar.filter(
        yatak => yatak.durum === "Dolu"
    ).length;

    const bos = toplam - dolu;

    const oran = toplam > 0
        ? (dolu / toplam) * 100
        : 0;

    document.getElementById("toplam-yatak").textContent =
        toplam;

    document.getElementById("bos-yatak").textContent =
        bos;

    document.getElementById("dolu-yatak").textContent =
        dolu;

    document.getElementById("doluluk-orani").textContent =
        "%" + oran.toLocaleString("tr-TR", {
            maximumFractionDigits: 1
        });

    document.getElementById("doluluk-ilerleme").style.width =
        oran + "%";

    document.getElementById("doluluk-cubugu")
        .setAttribute("aria-valuenow", oran);

    document.getElementById("doluluk-bilgisi").textContent =
        `${toplam} yatağın ${dolu} tanesi dolu, ${bos} tanesi boş.`;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${toplam} yatak kaydı gösteriliyor.`;

}

// Yatakları listele

function yataklariListele(liste = yataklar) {

    tablo.replaceChildren();

    liste.forEach(yatak => {

        const satir = document.createElement("tr");

        const bilgiler = [
            yatak.id,
            yatakNumarasiOlustur(yatak.id),
            klinikAdiBul(yatak.klinik_id)
        ];

        bilgiler.forEach(bilgi => {

            const hucre = document.createElement("td");

            hucre.textContent = bilgi;

            satir.appendChild(hucre);

        });

        // Yatak durum etiketi

        const durumHucre = document.createElement("td");
        const durumEtiketi = document.createElement("span");

        durumEtiketi.className =
            yatak.durum === "Boş"
                ? "yatak-durum bos"
                : "yatak-durum dolu";

        durumEtiketi.textContent = yatak.durum;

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
                yatakGoruntule(yatak.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () =>
                yatakDuzenle(yatak.id));

        const silDugmesi = islemHucre.querySelector(".sil");

        silDugmesi.addEventListener("click", () =>
            yatakSil(yatak.id));

        // Dolu yatakların silinmesini engelle

        if (yatak.durum === "Dolu") {

            silDugmesi.disabled = true;

            silDugmesi.title = "Dolu yatak silinemez";

        }

        satir.appendChild(islemHucre);

        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">
                    Yatak kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Arama ve filtreleme

function yatakAra() {

    const kelime = arama.value.trim()
        .toLocaleLowerCase("tr-TR");

    const klinikId = Number(klinikFiltre.value);
    const durum = durumFiltre.value;

    const sonuc = yataklar.filter(yatak => {

        const bilgiler = (
            yatakNumarasiOlustur(yatak.id) + " " +
            klinikAdiBul(yatak.klinik_id)
        ).toLocaleLowerCase("tr-TR");

        return bilgiler.includes(kelime) &&
            (!klinikId || yatak.klinik_id === klinikId) &&
            (!durum || yatak.durum === durum);

    });

    yataklariListele(sonuc);

}

arama.addEventListener("input", yatakAra);
klinikFiltre.addEventListener("change", yatakAra);
durumFiltre.addEventListener("change", yatakAra);

// Filtreleri temizle

document.getElementById("filtre-temizle")
    .addEventListener("click", function () {

        arama.value = "";
        klinikFiltre.value = "";
        durumFiltre.value = "";

        yatakAra();

    });

// Form alanlarını ayarla

function alanlariAyarla(kilitli) {

    yatakKlinik.disabled = kilitli;
    yatakDurum.disabled = kilitli;

    kaydetDugmesi.hidden = kilitli;

    formHatasi.classList.add("d-none");

}

// Yeni yatak oluşturma

document.getElementById("yeni-yatak")
    .addEventListener("click", function () {

        form.reset();

        yatakId.value = "";

        yatakNo.value = yatakNumarasiOlustur(sonrakiId);

        yatakDurum.value = "Boş";

        modalBaslik.textContent = "Yeni Yatak";

        alanlariAyarla(false);

        yatakModal.show();

    });

// Yatak bilgilerini forma aktar

function formuDoldur(yatak) {

    yatakId.value = yatak.id;

    yatakNo.value = yatakNumarasiOlustur(yatak.id);

    yatakKlinik.value = yatak.klinik_id;

    yatakDurum.value = yatak.durum;

}

// Yatak görüntüleme

function yatakGoruntule(id) {

    const yatak = yataklar.find(
        yatak => yatak.id === id
    );

    formuDoldur(yatak);

    modalBaslik.textContent = "Yatak Bilgileri";

    alanlariAyarla(true);

    yatakModal.show();

}

// Yatak düzenleme

function yatakDuzenle(id) {

    const yatak = yataklar.find(
        yatak => yatak.id === id
    );

    formuDoldur(yatak);

    modalBaslik.textContent = "Yatağı Düzenle";

    alanlariAyarla(false);

    yatakModal.show();

}

// Yatak ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    const id = Number(yatakId.value);
    const klinikId = Number(yatakKlinik.value);
    const durum = yatakDurum.value;

    // Klinik kontrolü

    if (!klinikler.some(klinik => klinik.id === klinikId)) {

        formHatasi.textContent =
            "Lütfen geçerli bir klinik seçiniz.";

        formHatasi.classList.remove("d-none");

        return;

    }

    // Durum kontrolü

    if (durum !== "Boş" && durum !== "Dolu") {

        formHatasi.textContent =
            "Geçerli bir yatak durumu seçiniz.";

        formHatasi.classList.remove("d-none");

        return;

    }

    const yatakBilgileri = {
        id: id || sonrakiId++,
        klinik_id: klinikId,
        durum: durum
    };

    if (id) {

        const sira = yataklar.findIndex(
            yatak => yatak.id === id
        );

        yataklar[sira] = yatakBilgileri;

    } else {

        yataklar.push(yatakBilgileri);

    }

    yatakModal.hide();

    yatakAra();

});

// Yatak silme penceresi

function yatakSil(id) {

    const yatak = yataklar.find(
        yatak => yatak.id === id
    );

    if (yatak.durum === "Dolu") {
        return;
    }

    silinecekId = id;

    document.getElementById("sil-mesaji").textContent =
        `${yatakNumarasiOlustur(id)} numaralı yatağı ` +
        `silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        yataklar = yataklar.filter(
            yatak => yatak.id !== silinecekId ||
                yatak.durum === "Dolu"
        );

        silinecekId = null;

        silModal.hide();

        yatakAra();

    });

// Sayfa açıldığında çalıştır

secenekleriOlustur();
yataklariListele();