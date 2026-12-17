// Örnek hasta kayıtları

let hastalar = [
    {
        id: 1,
        ad: "Ahmet",
        soyad: "Yılmaz",
        tc: "00000000001",
        dogum: "1985-05-12",
        telefon: "05000000001"
    },
    {
        id: 2,
        ad: "Ayşe",
        soyad: "Demir",
        tc: "00000000002",
        dogum: "1992-08-23",
        telefon: "05000000002"
    },
    {
        id: 3,
        ad: "Mehmet",
        soyad: "Şahin",
        tc: "00000000003",
        dogum: "1978-11-04",
        telefon: "05000000003"
    },
    {
        id: 4,
        ad: "Zeynep",
        soyad: "Aydın",
        tc: "00000000004",
        dogum: "2001-02-16",
        telefon: "05000000004"
    }
];

let sonrakiId = 5;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("hasta-tablosu");
const arama = document.getElementById("hasta-arama");
const form = document.getElementById("hasta-formu");

const hastaModal = new bootstrap.Modal(
    document.getElementById("hastaModal")
);

const silModal = new bootstrap.Modal(
    document.getElementById("silModal")
);

const hastaId = document.getElementById("hasta-id");
const hastaAd = document.getElementById("hasta-ad");
const hastaSoyad = document.getElementById("hasta-soyad");
const hastaTc = document.getElementById("hasta-tc");
const hastaDogum = document.getElementById("hasta-dogum");
const hastaTelefon = document.getElementById("hasta-telefon");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

const formAlanlari = [
    hastaAd,
    hastaSoyad,
    hastaTc,
    hastaDogum,
    hastaTelefon
];

// Gelecekteki doğum tarihlerini engelle

const bugun = new Date();

hastaDogum.max =
    bugun.getFullYear() + "-" +
    String(bugun.getMonth() + 1).padStart(2, "0") + "-" +
    String(bugun.getDate()).padStart(2, "0");

// Tarih biçimlendirme

function tarihBicimlendir(tarih) {
    return tarih.split("-").reverse().join(".");
}

// İstatistikleri güncelle

function istatistikleriGuncelle(liste) {

    document.getElementById("toplam-hasta").textContent =
        hastalar.length;

    document.getElementById("telefonlu-hasta").textContent =
        hastalar.filter(hasta => hasta.telefon !== "").length;

    document.getElementById("listelenen-hasta").textContent =
        liste.length;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${hastalar.length} hasta kaydı gösteriliyor.`;

}

// Hasta listesini oluştur

function hastalariListele(liste = hastalar) {

    tablo.replaceChildren();

    liste.forEach(hasta => {

        const satir = document.createElement("tr");

        const bilgiler = [
            hasta.id,
            hasta.ad + " " + hasta.soyad,
            hasta.tc,
            tarihBicimlendir(hasta.dogum),
            hasta.telefon || "-"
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
            .addEventListener("click", () => hastaGoruntule(hasta.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () => hastaDuzenle(hasta.id));

        islemHucre.querySelector(".sil")
            .addEventListener("click", () => hastaSil(hasta.id));

        satir.appendChild(islemHucre);
        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    Hasta kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Hasta arama

function hastaAra() {

    const kelime = arama.value.trim().toLocaleLowerCase("tr-TR");

    const sonuc = hastalar.filter(hasta => {

        const adSoyad =
            (hasta.ad + " " + hasta.soyad)
                .toLocaleLowerCase("tr-TR");

        return adSoyad.includes(kelime) ||
            hasta.tc.includes(kelime);

    });

    hastalariListele(sonuc);

}

arama.addEventListener("input", hastaAra);

// Form alanlarını etkinleştir veya kilitle

function alanlariAyarla(kilitli) {

    formAlanlari.forEach(alan => {
        alan.readOnly = kilitli;
    });

    kaydetDugmesi.hidden = kilitli;
    formHatasi.classList.add("d-none");

}

// Yeni hasta ekleme penceresi

document.getElementById("yeni-hasta")
    .addEventListener("click", function () {

        form.reset();

        hastaId.value = "";

        modalBaslik.textContent = "Yeni Hasta Ekle";

        alanlariAyarla(false);

        hastaModal.show();

    });

// Hasta bilgilerini forma aktar

function formuDoldur(hasta) {

    hastaId.value = hasta.id;
    hastaAd.value = hasta.ad;
    hastaSoyad.value = hasta.soyad;
    hastaTc.value = hasta.tc;
    hastaDogum.value = hasta.dogum;
    hastaTelefon.value = hasta.telefon;

}

// Hasta görüntüleme

function hastaGoruntule(id) {

    const hasta = hastalar.find(hasta => hasta.id === id);

    formuDoldur(hasta);

    modalBaslik.textContent = "Hasta Bilgileri";

    alanlariAyarla(true);

    hastaModal.show();

}

// Hasta düzenleme

function hastaDuzenle(id) {

    const hasta = hastalar.find(hasta => hasta.id === id);

    formuDoldur(hasta);

    modalBaslik.textContent = "Hasta Bilgilerini Düzenle";

    alanlariAyarla(false);

    hastaModal.show();

}

// Hasta ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    const id = Number(hastaId.value);
    const tc = hastaTc.value.trim();

    const ad = hastaAd.value.trim();
    const soyad = hastaSoyad.value.trim();

    if (!ad || !soyad) {

        formHatasi.textContent =
            "Ad ve soyad alanları boş bırakılamaz.";

        formHatasi.classList.remove("d-none");

        return;

    }

    const tcMevcut = hastalar.some(hasta =>
        hasta.tc === tc && hasta.id !== id
    );

    if (tcMevcut) {

        formHatasi.textContent =
            "Bu TC kimlik numarası zaten kayıtlı.";

        formHatasi.classList.remove("d-none");

        return;

    }

    const hastaBilgileri = {
        id: id || sonrakiId++,
        ad: ad,
        soyad: soyad,
        tc: tc,
        dogum: hastaDogum.value,
        telefon: hastaTelefon.value.trim()
    };

    if (id) {

        const sira = hastalar.findIndex(hasta => hasta.id === id);

        hastalar[sira] = hastaBilgileri;

    } else {

        hastalar.push(hastaBilgileri);

    }

    hastaModal.hide();

    hastaAra();

});

// Hasta silme penceresi

function hastaSil(id) {

    silinecekId = id;

    const hasta = hastalar.find(hasta => hasta.id === id);

    document.getElementById("sil-mesaji").textContent =
        `${hasta.ad} ${hasta.soyad} isimli hastayı silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        hastalar = hastalar.filter(
            hasta => hasta.id !== silinecekId
        );

        silinecekId = null;

        silModal.hide();

        hastaAra();

    });

// Sayfa açıldığında hastaları listele

hastalariListele();