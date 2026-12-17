// Örnek hasta kayıtları

const hastalar = [
    { id: 1, ad: "Ahmet Yılmaz" },
    { id: 2, ad: "Ayşe Demir" },
    { id: 3, ad: "Mehmet Şahin" },
    { id: 4, ad: "Zeynep Aydın" }
];

// Örnek sigorta kayıtları

let sigortalar = [
    {
        id: 1,
        hasta_id: 1,
        sirket: "SGK",
        kapsama_orani: 100
    },
    {
        id: 2,
        hasta_id: 2,
        sirket: "Allianz Sigorta",
        kapsama_orani: 80
    },
    {
        id: 3,
        hasta_id: 3,
        sirket: "Anadolu Sigorta",
        kapsama_orani: 90
    },
    {
        id: 4,
        hasta_id: 4,
        sirket: "AXA Sigorta",
        kapsama_orani: 70
    },
    {
        id: 5,
        hasta_id: 1,
        sirket: "Türkiye Sigorta",
        kapsama_orani: 70
    }
];

let sonrakiId = 6;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("sigorta-tablosu");
const arama = document.getElementById("sigorta-arama");
const form = document.getElementById("sigorta-formu");

const sirketFiltre = document.getElementById("sirket-filtre");

const sigortaId = document.getElementById("sigorta-id");
const sigortaHasta = document.getElementById("sigorta-hasta");
const sigortaSirket = document.getElementById("sigorta-sirket");
const sigortaKapsama = document.getElementById("sigorta-kapsama");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

const sigortaModal = new bootstrap.Modal(
    document.getElementById("sigortaModal")
);

const silModal = new bootstrap.Modal(
    document.getElementById("silModal")
);

// Hasta seçeneklerini oluştur

function hastaSecenekleriOlustur() {

    hastalar.forEach(hasta => {

        const secenek = document.createElement("option");

        secenek.value = hasta.id;
        secenek.textContent = hasta.ad;

        sigortaHasta.appendChild(secenek);

    });

}

// Sigorta şirketi filtrelerini oluştur

function sirketSecenekleriOlustur() {

    const seciliSirket = sirketFiltre.value;

    sirketFiltre.replaceChildren();

    const tumSirketler = document.createElement("option");

    tumSirketler.value = "";
    tumSirketler.textContent = "Tüm sigorta şirketleri";

    sirketFiltre.appendChild(tumSirketler);

    const sirketler = new Map();

    sigortalar.forEach(sigorta => {

        const anahtar = sigorta.sirket
            .toLocaleLowerCase("tr-TR");

        sirketler.set(anahtar, sigorta.sirket);

    });

    const siraliSirketler = [...sirketler.entries()].sort(
        (a, b) => a[1].localeCompare(b[1], "tr")
    );

    siraliSirketler.forEach(([anahtar, ad]) => {

        const secenek = document.createElement("option");

        secenek.value = anahtar;
        secenek.textContent = ad;

        sirketFiltre.appendChild(secenek);

    });

    if (sirketler.has(seciliSirket)) {

        sirketFiltre.value = seciliSirket;

    }

}

// Hasta adını bul

function hastaAdiBul(id) {

    return hastalar.find(hasta => hasta.id === id).ad;

}

// İstatistikleri güncelle

function istatistikleriGuncelle(liste) {

    const toplam = sigortalar.length;

    const sigortaliHasta = new Set(
        sigortalar.map(sigorta => sigorta.hasta_id)
    ).size;

    const toplamKapsama = sigortalar.reduce(
        (toplam, sigorta) =>
            toplam + sigorta.kapsama_orani,
        0
    );

    const ortalama = toplam > 0
        ? toplamKapsama / toplam
        : 0;

    document.getElementById("toplam-sigorta").textContent =
        toplam;

    document.getElementById("sigortali-hasta").textContent =
        sigortaliHasta;

    document.getElementById("ortalama-kapsama").textContent =
        "%" + ortalama.toLocaleString("tr-TR", {
            maximumFractionDigits: 1
        });

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${toplam} sigorta kaydı gösteriliyor.`;

}

// Kapsama oranı çubuğu oluştur

function kapsamaCubuguOlustur(oran) {

    const alan = document.createElement("div");

    alan.className = "kapsama-alani";

    const deger = document.createElement("span");

    deger.className = "kapsama-yuzde";
    deger.textContent = "%" + oran;

    const cubuk = document.createElement("div");

    cubuk.className = "sigorta-cubugu";

    cubuk.setAttribute("role", "progressbar");
    cubuk.setAttribute("aria-label", "Sigorta kapsama oranı");
    cubuk.setAttribute("aria-valuemin", "0");
    cubuk.setAttribute("aria-valuemax", "100");
    cubuk.setAttribute("aria-valuenow", oran);

    const ilerleme = document.createElement("div");

    ilerleme.className = "sigorta-ilerleme";
    ilerleme.style.width = oran + "%";

    cubuk.appendChild(ilerleme);

    alan.appendChild(deger);
    alan.appendChild(cubuk);

    return alan;

}

// Sigortaları listele

function sigortalariListele(liste = sigortalar) {

    tablo.replaceChildren();

    liste.forEach(sigorta => {

        const satir = document.createElement("tr");

        const bilgiler = [
            sigorta.id,
            hastaAdiBul(sigorta.hasta_id),
            sigorta.sirket
        ];

        bilgiler.forEach(bilgi => {

            const hucre = document.createElement("td");

            hucre.textContent = bilgi;

            satir.appendChild(hucre);

        });

        // Kapsama oranı

        const kapsamaHucre = document.createElement("td");

        kapsamaHucre.appendChild(
            kapsamaCubuguOlustur(sigorta.kapsama_orani)
        );

        satir.appendChild(kapsamaHucre);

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
                sigortaGoruntule(sigorta.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () =>
                sigortaDuzenle(sigorta.id));

        islemHucre.querySelector(".sil")
            .addEventListener("click", () =>
                sigortaSil(sigorta.id));

        satir.appendChild(islemHucre);

        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">
                    Sigorta kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Arama ve filtreleme

function sigortaAra() {

    const kelime = arama.value.trim()
        .toLocaleLowerCase("tr-TR");

    const sirket = sirketFiltre.value;

    const sonuc = sigortalar.filter(sigorta => {

        const bilgiler = (
            hastaAdiBul(sigorta.hasta_id) + " " +
            sigorta.sirket
        ).toLocaleLowerCase("tr-TR");

        return bilgiler.includes(kelime) &&
            (!sirket ||
                sigorta.sirket.toLocaleLowerCase("tr-TR") === sirket);

    });

    sigortalariListele(sonuc);

}

arama.addEventListener("input", sigortaAra);
sirketFiltre.addEventListener("change", sigortaAra);

// Filtreleri temizle

document.getElementById("filtre-temizle")
    .addEventListener("click", function () {

        arama.value = "";
        sirketFiltre.value = "";

        sigortaAra();

    });

// Kapsama oranı ön izlemesi

function kapsamaOnizlemeGuncelle() {

    const deger = Number(sigortaKapsama.value) || 0;

    const oran = Math.min(100, Math.max(0, deger));

    document.getElementById("kapsama-degeri").textContent =
        "%" + oran;

    document.getElementById("kapsama-ilerleme").style.width =
        oran + "%";

}

sigortaKapsama.addEventListener(
    "input",
    kapsamaOnizlemeGuncelle
);

// Form alanlarını ayarla

function alanlariAyarla(kilitli) {

    sigortaHasta.disabled = kilitli;
    sigortaSirket.readOnly = kilitli;
    sigortaKapsama.readOnly = kilitli;

    kaydetDugmesi.hidden = kilitli;

    formHatasi.classList.add("d-none");

}

// Yeni sigorta oluşturma

document.getElementById("yeni-sigorta")
    .addEventListener("click", function () {

        form.reset();

        sigortaId.value = "";

        modalBaslik.textContent = "Yeni Sigorta";

        alanlariAyarla(false);

        kapsamaOnizlemeGuncelle();

        sigortaModal.show();

    });

// Sigorta bilgilerini forma aktar

function formuDoldur(sigorta) {

    sigortaId.value = sigorta.id;

    sigortaHasta.value = sigorta.hasta_id;

    sigortaSirket.value = sigorta.sirket;

    sigortaKapsama.value = sigorta.kapsama_orani;

    kapsamaOnizlemeGuncelle();

}

// Sigorta görüntüleme

function sigortaGoruntule(id) {

    const sigorta = sigortalar.find(
        sigorta => sigorta.id === id
    );

    formuDoldur(sigorta);

    modalBaslik.textContent = "Sigorta Bilgileri";

    alanlariAyarla(true);

    sigortaModal.show();

}

// Sigorta düzenleme

function sigortaDuzenle(id) {

    const sigorta = sigortalar.find(
        sigorta => sigorta.id === id
    );

    formuDoldur(sigorta);

    modalBaslik.textContent = "Sigortayı Düzenle";

    alanlariAyarla(false);

    sigortaModal.show();

}

// Hata mesajı göster

function hataGoster(mesaj) {

    formHatasi.textContent = mesaj;

    formHatasi.classList.remove("d-none");

}

// Sigorta ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    formHatasi.classList.add("d-none");

    const id = Number(sigortaId.value);
    const hastaId = Number(sigortaHasta.value);
    const sirket = sigortaSirket.value.trim();
    const kapsama = Number(sigortaKapsama.value);

    // Hasta kontrolü

    if (!hastalar.some(hasta => hasta.id === hastaId)) {

        hataGoster("Lütfen geçerli bir hasta seçiniz.");

        return;

    }

    // Sigorta şirketi kontrolü

    if (!sirket || sirket.length > 100) {

        hataGoster("Geçerli bir sigorta şirketi giriniz.");

        return;

    }

    // Kapsama oranı kontrolü

    if (
        sigortaKapsama.value === "" ||
        !Number.isInteger(kapsama) ||
        kapsama < 0 ||
        kapsama > 100
    ) {

        hataGoster(
            "Kapsama oranı 0 ile 100 arasında bir tam sayı olmalıdır."
        );

        return;

    }

    const sigortaBilgileri = {
        id: id || sonrakiId++,
        hasta_id: hastaId,
        sirket: sirket,
        kapsama_orani: kapsama
    };

    if (id) {

        const sira = sigortalar.findIndex(
            sigorta => sigorta.id === id
        );

        sigortalar[sira] = sigortaBilgileri;

    } else {

        sigortalar.push(sigortaBilgileri);

    }

    sigortaModal.hide();

    sirketSecenekleriOlustur();

    sigortaAra();

});

// Sigorta silme penceresi

function sigortaSil(id) {

    silinecekId = id;

    const sigorta = sigortalar.find(
        sigorta => sigorta.id === id
    );

    document.getElementById("sil-mesaji").textContent =
        `${hastaAdiBul(sigorta.hasta_id)} isimli hastanın ` +
        `${sigorta.sirket} sigorta kaydını ` +
        `silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        sigortalar = sigortalar.filter(
            sigorta => sigorta.id !== silinecekId
        );

        silinecekId = null;

        silModal.hide();

        sirketSecenekleriOlustur();

        sigortaAra();

    });

// Sayfa açıldığında çalıştır

hastaSecenekleriOlustur();
sirketSecenekleriOlustur();
sigortalariListele();