// Örnek hasta kayıtları

const hastalar = [
    { id: 1, ad: "Ahmet Yılmaz" },
    { id: 2, ad: "Ayşe Demir" },
    { id: 3, ad: "Mehmet Şahin" },
    { id: 4, ad: "Zeynep Aydın" }
];

// Örnek doktor kayıtları

const doktorlar = [
    { id: 1, ad: "Dr. Ali Kaya" },
    { id: 2, ad: "Dr. Elif Çelik" },
    { id: 3, ad: "Dr. Murat Akın" },
    { id: 4, ad: "Dr. Selin Yıldız" }
];

// Tarih oluşturma

function tarihOlustur(gun = 0) {

    const tarih = new Date();

    tarih.setDate(tarih.getDate() + gun);

    return tarih.getFullYear() + "-" +
        String(tarih.getMonth() + 1).padStart(2, "0") + "-" +
        String(tarih.getDate()).padStart(2, "0");

}

// Örnek ameliyat kayıtları

let ameliyatlar = [
    {
        id: 1,
        hasta_id: 1,
        doktor_id: 1,
        tarih: tarihOlustur(),
        saat: "08:00"
    },
    {
        id: 2,
        hasta_id: 2,
        doktor_id: 4,
        tarih: tarihOlustur(),
        saat: "13:00"
    },
    {
        id: 3,
        hasta_id: 3,
        doktor_id: 3,
        tarih: tarihOlustur(1),
        saat: "10:00"
    },
    {
        id: 4,
        hasta_id: 4,
        doktor_id: 4,
        tarih: tarihOlustur(2),
        saat: "09:30"
    },
    {
        id: 5,
        hasta_id: 1,
        doktor_id: 1,
        tarih: tarihOlustur(4),
        saat: "11:00"
    }
];

let sonrakiId = 6;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("ameliyat-tablosu");
const arama = document.getElementById("ameliyat-arama");
const form = document.getElementById("ameliyat-formu");

const tarihFiltre = document.getElementById("tarih-filtre");
const doktorFiltre = document.getElementById("doktor-filtre");

const ameliyatId = document.getElementById("ameliyat-id");
const ameliyatHasta = document.getElementById("ameliyat-hasta");
const ameliyatDoktor = document.getElementById("ameliyat-doktor");
const ameliyatTarih = document.getElementById("ameliyat-tarih");
const ameliyatSaat = document.getElementById("ameliyat-saat");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

const ameliyatModal = new bootstrap.Modal(
    document.getElementById("ameliyatModal")
);

const silModal = new bootstrap.Modal(
    document.getElementById("silModal")
);

// Hasta ve doktor seçenekleri

function secenekleriOlustur() {

    hastalar.forEach(hasta => {

        const secenek = document.createElement("option");

        secenek.value = hasta.id;
        secenek.textContent = hasta.ad;

        ameliyatHasta.appendChild(secenek);

    });

    doktorlar.forEach(doktor => {

        const secenek = document.createElement("option");

        secenek.value = doktor.id;
        secenek.textContent = doktor.ad;

        ameliyatDoktor.appendChild(secenek);
        doktorFiltre.appendChild(secenek.cloneNode(true));

    });

}

// Hasta adını bul

function hastaAdiBul(id) {

    return hastalar.find(hasta => hasta.id === id).ad;

}

// Doktor adını bul

function doktorAdiBul(id) {

    return doktorlar.find(doktor => doktor.id === id).ad;

}

// Tarih biçimlendirme

function tarihBicimlendir(tarih) {

    return tarih.split("-").reverse().join(".");

}

// İstatistikleri güncelle

function istatistikleriGuncelle(liste) {

    const bugun = tarihOlustur();

    document.getElementById("toplam-ameliyat").textContent =
        ameliyatlar.length;

    document.getElementById("bugunku-ameliyat").textContent =
        ameliyatlar.filter(
            ameliyat => ameliyat.tarih === bugun
        ).length;

    document.getElementById("yaklasan-ameliyat").textContent =
        ameliyatlar.filter(
            ameliyat => ameliyat.tarih > bugun
        ).length;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${ameliyatlar.length} ameliyat kaydı gösteriliyor.`;

}

// Ameliyatları listele

function ameliyatlariListele(liste = ameliyatlar) {

    tablo.replaceChildren();

    const siraliListe = [...liste].sort((a, b) =>
        (a.tarih + a.saat).localeCompare(b.tarih + b.saat)
    );

    siraliListe.forEach(ameliyat => {

        const satir = document.createElement("tr");

        const bilgiler = [
            ameliyat.id,
            hastaAdiBul(ameliyat.hasta_id),
            doktorAdiBul(ameliyat.doktor_id),
            tarihBicimlendir(ameliyat.tarih),
            ameliyat.saat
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
            .addEventListener("click", () =>
                ameliyatGoruntule(ameliyat.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () =>
                ameliyatDuzenle(ameliyat.id));

        islemHucre.querySelector(".sil")
            .addEventListener("click", () =>
                ameliyatSil(ameliyat.id));

        satir.appendChild(islemHucre);

        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    Ameliyat kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Arama ve filtreleme

function ameliyatAra() {

    const kelime = arama.value.trim().toLocaleLowerCase("tr-TR");
    const tarih = tarihFiltre.value;
    const doktorId = Number(doktorFiltre.value);

    const sonuc = ameliyatlar.filter(ameliyat => {

        const bilgiler = (
            hastaAdiBul(ameliyat.hasta_id) + " " +
            doktorAdiBul(ameliyat.doktor_id)
        ).toLocaleLowerCase("tr-TR");

        return bilgiler.includes(kelime) &&
            (!tarih || ameliyat.tarih === tarih) &&
            (!doktorId || ameliyat.doktor_id === doktorId);

    });

    ameliyatlariListele(sonuc);

}

arama.addEventListener("input", ameliyatAra);
tarihFiltre.addEventListener("change", ameliyatAra);
doktorFiltre.addEventListener("change", ameliyatAra);

// Filtreleri temizle

document.getElementById("filtre-temizle")
    .addEventListener("click", function () {

        arama.value = "";
        tarihFiltre.value = "";
        doktorFiltre.value = "";

        ameliyatAra();

    });

// Form alanlarını ayarla

function alanlariAyarla(kilitli) {

    ameliyatHasta.disabled = kilitli;
    ameliyatDoktor.disabled = kilitli;

    ameliyatTarih.readOnly = kilitli;
    ameliyatSaat.readOnly = kilitli;

    kaydetDugmesi.hidden = kilitli;

    formHatasi.classList.add("d-none");

}

// Yeni ameliyat oluşturma

document.getElementById("yeni-ameliyat")
    .addEventListener("click", function () {

        form.reset();

        ameliyatId.value = "";
        ameliyatTarih.min = tarihOlustur();
        ameliyatTarih.value = tarihOlustur();

        modalBaslik.textContent = "Yeni Ameliyat";

        alanlariAyarla(false);

        ameliyatModal.show();

    });

// Ameliyat bilgilerini forma aktar

function formuDoldur(ameliyat) {

    ameliyatId.value = ameliyat.id;
    ameliyatHasta.value = ameliyat.hasta_id;
    ameliyatDoktor.value = ameliyat.doktor_id;
    ameliyatTarih.value = ameliyat.tarih;
    ameliyatSaat.value = ameliyat.saat;

}

// Ameliyat görüntüleme

function ameliyatGoruntule(id) {

    const ameliyat = ameliyatlar.find(
        ameliyat => ameliyat.id === id
    );

    ameliyatTarih.removeAttribute("min");

    formuDoldur(ameliyat);

    modalBaslik.textContent = "Ameliyat Bilgileri";

    alanlariAyarla(true);

    ameliyatModal.show();

}

// Ameliyat düzenleme

function ameliyatDuzenle(id) {

    const ameliyat = ameliyatlar.find(
        ameliyat => ameliyat.id === id
    );

    ameliyatTarih.min = tarihOlustur();

    formuDoldur(ameliyat);

    modalBaslik.textContent = "Ameliyatı Düzenle";

    alanlariAyarla(false);

    ameliyatModal.show();

}

// Ameliyat ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    const id = Number(ameliyatId.value);
    const hastaId = Number(ameliyatHasta.value);
    const doktorId = Number(ameliyatDoktor.value);
    const tarih = ameliyatTarih.value;
    const saat = ameliyatSaat.value;

    // Geçmiş tarih ve saat kontrolü

    const secilenZaman = new Date(tarih + "T" + saat);

    if (secilenZaman < new Date()) {

        formHatasi.textContent =
            "Geçmiş bir tarih veya saate ameliyat planlanamaz.";

        formHatasi.classList.remove("d-none");

        return;

    }

    // Doktor çakışma kontrolü

    const doktorCakisma = ameliyatlar.some(ameliyat =>
        ameliyat.doktor_id === doktorId &&
        ameliyat.tarih === tarih &&
        ameliyat.saat === saat &&
        ameliyat.id !== id
    );

    if (doktorCakisma) {

        formHatasi.textContent =
            "Seçilen doktorun bu tarih ve saatte başka bir ameliyatı bulunmaktadır.";

        formHatasi.classList.remove("d-none");

        return;

    }

    // Hasta çakışma kontrolü

    const hastaCakisma = ameliyatlar.some(ameliyat =>
        ameliyat.hasta_id === hastaId &&
        ameliyat.tarih === tarih &&
        ameliyat.saat === saat &&
        ameliyat.id !== id
    );

    if (hastaCakisma) {

        formHatasi.textContent =
            "Seçilen hastanın bu tarih ve saatte başka bir ameliyatı bulunmaktadır.";

        formHatasi.classList.remove("d-none");

        return;

    }

    const ameliyatBilgileri = {
        id: id || sonrakiId++,
        hasta_id: hastaId,
        doktor_id: doktorId,
        tarih: tarih,
        saat: saat
    };

    if (id) {

        const sira = ameliyatlar.findIndex(
            ameliyat => ameliyat.id === id
        );

        ameliyatlar[sira] = ameliyatBilgileri;

    } else {

        ameliyatlar.push(ameliyatBilgileri);

    }

    ameliyatModal.hide();

    ameliyatAra();

});

// Ameliyat silme penceresi

function ameliyatSil(id) {

    silinecekId = id;

    const ameliyat = ameliyatlar.find(
        ameliyat => ameliyat.id === id
    );

    document.getElementById("sil-mesaji").textContent =
        `${hastaAdiBul(ameliyat.hasta_id)} isimli hastanın ` +
        `${tarihBicimlendir(ameliyat.tarih)} tarihli ` +
        `${ameliyat.saat} saatindeki ameliyatını silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        ameliyatlar = ameliyatlar.filter(
            ameliyat => ameliyat.id !== silinecekId
        );

        silinecekId = null;

        silModal.hide();

        ameliyatAra();

    });

// Sayfa açıldığında çalıştır

secenekleriOlustur();
ameliyatlariListele();