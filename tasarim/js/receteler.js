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

// Örnek ilaç kayıtları

const ilaclar = [
    { id: 1, ad: "Parasetamol", stok: 120 },
    { id: 2, ad: "Amoksisilin", stok: 85 },
    { id: 3, ad: "İbuprofen", stok: 65 },
    { id: 4, ad: "Pantoprazol", stok: 100 },
    { id: 5, ad: "Metformin", stok: 10 },
    { id: 6, ad: "Loratadin", stok: 0 }
];

// Tarih oluşturma

function tarihOlustur(gun = 0) {

    const tarih = new Date();

    tarih.setDate(tarih.getDate() + gun);

    return tarih.getFullYear() + "-" +
        String(tarih.getMonth() + 1).padStart(2, "0") + "-" +
        String(tarih.getDate()).padStart(2, "0");

}

// Örnek reçete kayıtları

let receteler = [
    {
        id: 1,
        hasta_id: 1,
        doktor_id: 1,
        tarih: tarihOlustur(),
        ilaclar: [
            { ilac_id: 1, adet: 1 },
            { ilac_id: 3, adet: 2 }
        ]
    },
    {
        id: 2,
        hasta_id: 2,
        doktor_id: 2,
        tarih: tarihOlustur(),
        ilaclar: [
            { ilac_id: 2, adet: 1 },
            { ilac_id: 4, adet: 1 },
            { ilac_id: 1, adet: 2 }
        ]
    },
    {
        id: 3,
        hasta_id: 3,
        doktor_id: 3,
        tarih: tarihOlustur(-1),
        ilaclar: [
            { ilac_id: 5, adet: 1 }
        ]
    },
    {
        id: 4,
        hasta_id: 1,
        doktor_id: 1,
        tarih: tarihOlustur(-2),
        ilaclar: [
            { ilac_id: 1, adet: 2 },
            { ilac_id: 4, adet: 1 }
        ]
    }
];

let sonrakiId = 5;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("recete-tablosu");
const arama = document.getElementById("recete-arama");
const form = document.getElementById("recete-formu");

const tarihFiltre = document.getElementById("tarih-filtre");
const doktorFiltre = document.getElementById("doktor-filtre");

const receteId = document.getElementById("recete-id");
const receteHasta = document.getElementById("recete-hasta");
const receteDoktor = document.getElementById("recete-doktor");
const receteTarih = document.getElementById("recete-tarih");

const receteIlaclari = document.getElementById("recete-ilaclari");
const ilacEkleDugmesi = document.getElementById("ilac-ekle");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

const receteModal = new bootstrap.Modal(
    document.getElementById("receteModal")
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

        receteHasta.appendChild(secenek);

    });

    doktorlar.forEach(doktor => {

        const secenek = document.createElement("option");

        secenek.value = doktor.id;
        secenek.textContent = doktor.ad;

        receteDoktor.appendChild(secenek);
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

    document.getElementById("toplam-recete").textContent =
        receteler.length;

    document.getElementById("bugunku-recete").textContent =
        receteler.filter(
            recete => recete.tarih === bugun
        ).length;

    document.getElementById("receteli-hasta").textContent =
        new Set(
            receteler.map(recete => recete.hasta_id)
        ).size;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${receteler.length} reçete kaydı gösteriliyor.`;

}

// Reçeteleri listele

function receteleriListele(liste = receteler) {

    tablo.replaceChildren();

    const siraliListe = [...liste].sort((a, b) =>
        b.tarih.localeCompare(a.tarih) || b.id - a.id
    );

    siraliListe.forEach(recete => {

        const satir = document.createElement("tr");

        const bilgiler = [
            recete.id,
            hastaAdiBul(recete.hasta_id),
            doktorAdiBul(recete.doktor_id),
            tarihBicimlendir(recete.tarih),
            recete.ilaclar.length + " çeşit"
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
                receteGoruntule(recete.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () =>
                receteDuzenle(recete.id));

        islemHucre.querySelector(".sil")
            .addEventListener("click", () =>
                receteSil(recete.id));

        satir.appendChild(islemHucre);

        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    Reçete kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Arama ve filtreleme

function receteAra() {

    const kelime = arama.value.trim().toLocaleLowerCase("tr-TR");
    const tarih = tarihFiltre.value;
    const doktorId = Number(doktorFiltre.value);

    const sonuc = receteler.filter(recete => {

        const bilgiler = (
            hastaAdiBul(recete.hasta_id) + " " +
            doktorAdiBul(recete.doktor_id)
        ).toLocaleLowerCase("tr-TR");

        return bilgiler.includes(kelime) &&
            (!tarih || recete.tarih === tarih) &&
            (!doktorId || recete.doktor_id === doktorId);

    });

    receteleriListele(sonuc);

}

arama.addEventListener("input", receteAra);
tarihFiltre.addEventListener("change", receteAra);
doktorFiltre.addEventListener("change", receteAra);

// Filtreleri temizle

document.getElementById("filtre-temizle")
    .addEventListener("click", function () {

        arama.value = "";
        tarihFiltre.value = "";
        doktorFiltre.value = "";

        receteAra();

    });

// Reçete özetini güncelle

function receteOzetiGuncelle() {

    const satirlar = receteIlaclari.querySelectorAll(
        ".recete-ilac-satiri"
    );

    const secilenIlaclar = new Set();

    let toplamAdet = 0;

    satirlar.forEach(satir => {

        const ilacId = Number(
            satir.querySelector(".ilac-secimi").value
        );

        const adet = Number(
            satir.querySelector(".ilac-adedi").value
        );

        if (ilacId) {

            secilenIlaclar.add(ilacId);

            if (Number.isInteger(adet) && adet > 0) {
                toplamAdet += adet;
            }

        }

    });

    document.getElementById("ilac-cesidi").textContent =
        secilenIlaclar.size;

    document.getElementById("toplam-adet").textContent =
        toplamAdet;

}

// Dinamik ilaç satırı oluştur

function ilacSatiriEkle(ilacId = "", adet = 1) {

    const satir = document.createElement("div");

    satir.className = "recete-ilac-satiri";

    satir.innerHTML = `
        <select class="form-select ilac-secimi"
                aria-label="İlaç seçimi"
                required>
            <option value="">İlaç seçiniz</option>
        </select>

        <input type="number"
               class="form-control ilac-adedi"
               aria-label="İlaç adedi"
               min="1"
               max="2147483647"
               step="1"
               required>

        <button type="button"
                class="btn btn-outline-danger ilac-kaldir"
                title="İlacı kaldır"
                aria-label="İlacı kaldır">
            <i class="bi bi-trash"></i>
        </button>
    `;

    const ilacSecimi = satir.querySelector(".ilac-secimi");
    const ilacAdedi = satir.querySelector(".ilac-adedi");
    const kaldirDugmesi = satir.querySelector(".ilac-kaldir");

    ilaclar.forEach(ilac => {

        const secenek = document.createElement("option");

        secenek.value = ilac.id;

        secenek.textContent =
            `${ilac.ad} (Stok: ${ilac.stok})`;

        ilacSecimi.appendChild(secenek);

    });

    ilacSecimi.value = ilacId;
    ilacAdedi.value = adet;

    ilacSecimi.addEventListener(
        "change", receteOzetiGuncelle
    );

    ilacAdedi.addEventListener(
        "input", receteOzetiGuncelle
    );

    kaldirDugmesi.addEventListener("click", function () {

        satir.remove();

        receteOzetiGuncelle();

    });

    receteIlaclari.appendChild(satir);

    receteOzetiGuncelle();

}

// Yeni ilaç satırı ekle

ilacEkleDugmesi.addEventListener("click", function () {

    ilacSatiriEkle();

});

// Form alanlarını ayarla

function alanlariAyarla(kilitli) {

    receteHasta.disabled = kilitli;
    receteDoktor.disabled = kilitli;
    receteTarih.readOnly = kilitli;

    kaydetDugmesi.hidden = kilitli;
    ilacEkleDugmesi.hidden = kilitli;

    receteIlaclari.querySelectorAll("select, input")
        .forEach(eleman => {

            eleman.disabled = kilitli;

        });

    receteIlaclari.querySelectorAll(".ilac-kaldir")
        .forEach(dugme => {

            dugme.hidden = kilitli;

        });

    formHatasi.classList.add("d-none");

}

// Yeni reçete oluşturma

document.getElementById("yeni-recete")
    .addEventListener("click", function () {

        form.reset();

        receteId.value = "";

        receteTarih.value = tarihOlustur();
        receteTarih.max = tarihOlustur();

        receteIlaclari.replaceChildren();

        ilacSatiriEkle();

        modalBaslik.textContent = "Yeni Reçete";

        alanlariAyarla(false);

        receteModal.show();

    });

// Reçete bilgilerini forma aktar

function formuDoldur(recete) {

    receteId.value = recete.id;
    receteHasta.value = recete.hasta_id;
    receteDoktor.value = recete.doktor_id;
    receteTarih.value = recete.tarih;

    receteIlaclari.replaceChildren();

    recete.ilaclar.forEach(ilac => {

        ilacSatiriEkle(ilac.ilac_id, ilac.adet);

    });

}

// Reçete görüntüleme

function receteGoruntule(id) {

    const recete = receteler.find(
        recete => recete.id === id
    );

    formuDoldur(recete);

    modalBaslik.textContent = "Reçete Bilgileri";

    alanlariAyarla(true);

    receteModal.show();

}

// Reçete düzenleme

function receteDuzenle(id) {

    const recete = receteler.find(
        recete => recete.id === id
    );

    formuDoldur(recete);

    receteTarih.max = tarihOlustur();

    modalBaslik.textContent = "Reçeteyi Düzenle";

    alanlariAyarla(false);

    receteModal.show();

}

// Hata mesajı göster

function hataGoster(mesaj) {

    formHatasi.textContent = mesaj;

    formHatasi.classList.remove("d-none");

}

// Reçete ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    formHatasi.classList.add("d-none");

    const id = Number(receteId.value);
    const hastaId = Number(receteHasta.value);
    const doktorId = Number(receteDoktor.value);
    const tarih = receteTarih.value;

    const satirlar = receteIlaclari.querySelectorAll(
        ".recete-ilac-satiri"
    );

    const secilenIlaclar = [];

    // Tarih kontrolü

    if (!tarih || tarih > tarihOlustur()) {

        hataGoster(
            "Gelecek tarihli reçete oluşturulamaz."
        );

        return;

    }

    // En az bir ilaç bulunmalı

    if (satirlar.length === 0) {

        hataGoster(
            "Reçeteye en az bir ilaç eklemelisiniz."
        );

        return;

    }

    // İlaç kontrolleri

    for (const satir of satirlar) {

        const ilacId = Number(
            satir.querySelector(".ilac-secimi").value
        );

        const adet = Number(
            satir.querySelector(".ilac-adedi").value
        );

        const ilac = ilaclar.find(
            ilac => ilac.id === ilacId
        );

        if (!ilac) {

            hataGoster("Lütfen bir ilaç seçiniz.");

            return;

        }

        // Adet kontrolü

        if (
            !Number.isInteger(adet) ||
            adet <= 0 ||
            adet > 2147483647
        ) {

            hataGoster(
                "İlaç adedi pozitif bir tam sayı olmalıdır."
            );

            return;

        }

        // Aynı ilaç kontrolü

        const ayniIlac = secilenIlaclar.some(
            kayit => kayit.ilac_id === ilacId
        );

        if (ayniIlac) {

            hataGoster(
                `${ilac.ad} birden fazla kez eklenemez.`
            );

            return;

        }

        // Örnek stok kontrolü

        if (adet > ilac.stok) {

            hataGoster(
                `${ilac.ad} için yeterli stok bulunmamaktadır.`
            );

            return;

        }

        secilenIlaclar.push({
            ilac_id: ilacId,
            adet: adet
        });

    }

    const receteBilgileri = {
        id: id || sonrakiId++,
        hasta_id: hastaId,
        doktor_id: doktorId,
        tarih: tarih,
        ilaclar: secilenIlaclar
    };

    if (id) {

        const sira = receteler.findIndex(
            recete => recete.id === id
        );

        receteler[sira] = receteBilgileri;

    } else {

        receteler.push(receteBilgileri);

    }

    receteModal.hide();

    receteAra();

});

// Reçete silme penceresi

function receteSil(id) {

    silinecekId = id;

    const recete = receteler.find(
        recete => recete.id === id
    );

    document.getElementById("sil-mesaji").textContent =
        `${hastaAdiBul(recete.hasta_id)} isimli hastanın ` +
        `${tarihBicimlendir(recete.tarih)} tarihli reçetesini ` +
        `silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        receteler = receteler.filter(
            recete => recete.id !== silinecekId
        );

        silinecekId = null;

        silModal.hide();

        receteAra();

    });

// Sayfa açıldığında çalıştır

secenekleriOlustur();
receteleriListele();