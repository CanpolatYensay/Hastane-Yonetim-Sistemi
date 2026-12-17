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

const bugun = tarihOlustur();

// Örnek randevu kayıtları

let randevular = [
    {
        id: 1,
        hasta_id: 1,
        doktor_id: 1,
        tarih: bugun,
        saat: "09:00"
    },
    {
        id: 2,
        hasta_id: 2,
        doktor_id: 2,
        tarih: bugun,
        saat: "10:30"
    },
    {
        id: 3,
        hasta_id: 3,
        doktor_id: 3,
        tarih: bugun,
        saat: "14:00"
    },
    {
        id: 4,
        hasta_id: 4,
        doktor_id: 4,
        tarih: tarihOlustur(1),
        saat: "11:00"
    },
    {
        id: 5,
        hasta_id: 1,
        doktor_id: 2,
        tarih: tarihOlustur(4),
        saat: "13:30"
    }
];

let sonrakiId = 6;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("randevu-tablosu");
const arama = document.getElementById("randevu-arama");
const form = document.getElementById("randevu-formu");

const tarihFiltre = document.getElementById("tarih-filtre");
const doktorFiltre = document.getElementById("doktor-filtre");

const randevuId = document.getElementById("randevu-id");
const randevuHasta = document.getElementById("randevu-hasta");
const randevuDoktor = document.getElementById("randevu-doktor");
const randevuTarih = document.getElementById("randevu-tarih");
const randevuSaat = document.getElementById("randevu-saat");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

const randevuModal = new bootstrap.Modal(
    document.getElementById("randevuModal")
);

const silModal = new bootstrap.Modal(
    document.getElementById("silModal")
);

// Hasta ve doktor seçeneklerini oluştur

function secenekleriOlustur() {

    hastalar.forEach(hasta => {

        const secenek = document.createElement("option");

        secenek.value = hasta.id;
        secenek.textContent = hasta.ad;

        randevuHasta.appendChild(secenek);

    });

    doktorlar.forEach(doktor => {

        const secenek = document.createElement("option");

        secenek.value = doktor.id;
        secenek.textContent = doktor.ad;

        randevuDoktor.appendChild(secenek);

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

    const bugununTarihi = tarihOlustur();

    document.getElementById("toplam-randevu").textContent =
        randevular.length;

    document.getElementById("bugunku-randevu").textContent =
        randevular.filter(
            randevu => randevu.tarih === bugununTarihi
        ).length;

    document.getElementById("yaklasan-randevu").textContent =
        randevular.filter(
            randevu => randevu.tarih > bugununTarihi
        ).length;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${randevular.length} randevu kaydı gösteriliyor.`;

}

// Randevuları listele

function randevulariListele(liste = randevular) {

    tablo.replaceChildren();

    const siraliListe = [...liste].sort((a, b) =>
        (a.tarih + a.saat).localeCompare(b.tarih + b.saat)
    );

    siraliListe.forEach(randevu => {

        const satir = document.createElement("tr");

        const bilgiler = [
            randevu.id,
            hastaAdiBul(randevu.hasta_id),
            doktorAdiBul(randevu.doktor_id),
            tarihBicimlendir(randevu.tarih),
            randevu.saat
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
                randevuGoruntule(randevu.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () =>
                randevuDuzenle(randevu.id));

        islemHucre.querySelector(".sil")
            .addEventListener("click", () =>
                randevuSil(randevu.id));

        satir.appendChild(islemHucre);

        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    Randevu kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Arama ve filtreleme

function randevuAra() {

    const kelime = arama.value.trim().toLocaleLowerCase("tr-TR");
    const tarih = tarihFiltre.value;
    const doktorId = Number(doktorFiltre.value);

    const sonuc = randevular.filter(randevu => {

        const bilgiler = (
            hastaAdiBul(randevu.hasta_id) + " " +
            doktorAdiBul(randevu.doktor_id)
        ).toLocaleLowerCase("tr-TR");

        return bilgiler.includes(kelime) &&
            (!tarih || randevu.tarih === tarih) &&
            (!doktorId || randevu.doktor_id === doktorId);

    });

    randevulariListele(sonuc);

}

arama.addEventListener("input", randevuAra);
tarihFiltre.addEventListener("change", randevuAra);
doktorFiltre.addEventListener("change", randevuAra);

// Filtreleri temizle

document.getElementById("filtre-temizle")
    .addEventListener("click", function () {

        arama.value = "";
        tarihFiltre.value = "";
        doktorFiltre.value = "";

        randevuAra();

    });

// Form alanlarını ayarla

function alanlariAyarla(kilitli) {

    randevuHasta.disabled = kilitli;
    randevuDoktor.disabled = kilitli;

    randevuTarih.readOnly = kilitli;
    randevuSaat.readOnly = kilitli;

    kaydetDugmesi.hidden = kilitli;

    formHatasi.classList.add("d-none");

}

// Yeni randevu oluşturma

document.getElementById("yeni-randevu")
    .addEventListener("click", function () {

        form.reset();

        randevuId.value = "";
        randevuTarih.min = tarihOlustur();
        randevuTarih.value = tarihOlustur();

        modalBaslik.textContent = "Yeni Randevu";

        alanlariAyarla(false);

        randevuModal.show();

    });

// Randevu bilgilerini forma aktar

function formuDoldur(randevu) {

    randevuId.value = randevu.id;
    randevuHasta.value = randevu.hasta_id;
    randevuDoktor.value = randevu.doktor_id;
    randevuTarih.value = randevu.tarih;
    randevuSaat.value = randevu.saat;

}

// Randevu görüntüleme

function randevuGoruntule(id) {

    const randevu = randevular.find(
        randevu => randevu.id === id
    );

    randevuTarih.removeAttribute("min");

    formuDoldur(randevu);

    modalBaslik.textContent = "Randevu Bilgileri";

    alanlariAyarla(true);

    randevuModal.show();

}

// Randevu düzenleme

function randevuDuzenle(id) {

    const randevu = randevular.find(
        randevu => randevu.id === id
    );

    randevuTarih.min = tarihOlustur();

    formuDoldur(randevu);

    modalBaslik.textContent = "Randevuyu Düzenle";

    alanlariAyarla(false);

    randevuModal.show();

}

// Randevu ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    const id = Number(randevuId.value);
    const hastaId = Number(randevuHasta.value);
    const doktorId = Number(randevuDoktor.value);
    const tarih = randevuTarih.value;
    const saat = randevuSaat.value;

    // Geçmiş tarih ve saat kontrolü

    const secilenZaman = new Date(tarih + "T" + saat);

    if (secilenZaman < new Date()) {

        formHatasi.textContent =
            "Geçmiş bir tarih veya saate randevu oluşturulamaz.";

        formHatasi.classList.remove("d-none");

        return;

    }

    // Doktor randevu çakışma kontrolü

    const doktorCakisma = randevular.some(randevu =>
        randevu.doktor_id === doktorId &&
        randevu.tarih === tarih &&
        randevu.saat === saat &&
        randevu.id !== id
    );

    if (doktorCakisma) {

        formHatasi.textContent =
            "Seçilen doktorun bu tarih ve saatte başka bir randevusu bulunmaktadır.";

        formHatasi.classList.remove("d-none");

        return;

    }

    // Hasta randevu çakışma kontrolü

    const hastaCakisma = randevular.some(randevu =>
        randevu.hasta_id === hastaId &&
        randevu.tarih === tarih &&
        randevu.saat === saat &&
        randevu.id !== id
    );

    if (hastaCakisma) {

        formHatasi.textContent =
            "Seçilen hastanın bu tarih ve saatte başka bir randevusu bulunmaktadır.";

        formHatasi.classList.remove("d-none");

        return;

    }

    const randevuBilgileri = {
        id: id || sonrakiId++,
        hasta_id: hastaId,
        doktor_id: doktorId,
        tarih: tarih,
        saat: saat
    };

    if (id) {

        const sira = randevular.findIndex(
            randevu => randevu.id === id
        );

        randevular[sira] = randevuBilgileri;

    } else {

        randevular.push(randevuBilgileri);

    }

    randevuModal.hide();

    randevuAra();

});

// Randevu silme penceresi

function randevuSil(id) {

    silinecekId = id;

    const randevu = randevular.find(
        randevu => randevu.id === id
    );

    document.getElementById("sil-mesaji").textContent =
        `${hastaAdiBul(randevu.hasta_id)} isimli hastanın ` +
        `${tarihBicimlendir(randevu.tarih)} tarihli ` +
        `${randevu.saat} saatindeki randevusunu silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        randevular = randevular.filter(
            randevu => randevu.id !== silinecekId
        );

        silinecekId = null;

        silModal.hide();

        randevuAra();

    });

// Sayfa açıldığında çalıştır

secenekleriOlustur();
randevulariListele();