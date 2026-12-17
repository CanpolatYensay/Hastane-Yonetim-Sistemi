// Örnek hasta kayıtları

const hastalar = [
    { id: 1, ad: "Ahmet Yılmaz" },
    { id: 2, ad: "Ayşe Demir" },
    { id: 3, ad: "Mehmet Şahin" },
    { id: 4, ad: "Zeynep Aydın" }
];

// Tarih oluşturma

function tarihOlustur(gun = 0) {

    const tarih = new Date();

    tarih.setDate(tarih.getDate() + gun);

    return tarih.getFullYear() + "-" +
        String(tarih.getMonth() + 1).padStart(2, "0") + "-" +
        String(tarih.getDate()).padStart(2, "0");

}

// Örnek laboratuvar kayıtları

let testler = [
    {
        id: 1,
        hasta_id: 1,
        test_adi: "Hemoglobin",
        sonuc: "14 g/dL",
        tarih: tarihOlustur()
    },
    {
        id: 2,
        hasta_id: 2,
        test_adi: "Glukoz",
        sonuc: "92 mg/dL",
        tarih: tarihOlustur()
    },
    {
        id: 3,
        hasta_id: 3,
        test_adi: "Kreatinin",
        sonuc: "0,9 mg/dL",
        tarih: tarihOlustur()
    },
    {
        id: 4,
        hasta_id: 4,
        test_adi: "TSH",
        sonuc: "2,1 mIU/L",
        tarih: tarihOlustur(-1)
    },
    {
        id: 5,
        hasta_id: 1,
        test_adi: "Kolesterol",
        sonuc: "180 mg/dL",
        tarih: tarihOlustur(-1)
    },
    {
        id: 6,
        hasta_id: 2,
        test_adi: "CRP",
        sonuc: "3 mg/L",
        tarih: tarihOlustur(-2)
    }
];

let sonrakiId = 7;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("test-tablosu");
const arama = document.getElementById("test-arama");
const form = document.getElementById("test-formu");

const tarihFiltre = document.getElementById("tarih-filtre");
const testFiltre = document.getElementById("test-filtre");

const testId = document.getElementById("test-id");
const testHasta = document.getElementById("test-hasta");
const testAdi = document.getElementById("test-adi");
const testSonuc = document.getElementById("test-sonuc");
const testTarih = document.getElementById("test-tarih");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

const testModal = new bootstrap.Modal(
    document.getElementById("testModal")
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

        testHasta.appendChild(secenek);

    });

}

// Test filtresi seçeneklerini oluştur

function testSecenekleriOlustur() {

    const seciliTest = testFiltre.value;

    testFiltre.replaceChildren();

    const tumTestler = document.createElement("option");

    tumTestler.value = "";
    tumTestler.textContent = "Tüm testler";

    testFiltre.appendChild(tumTestler);

    const testAdlari = new Map();

    testler.forEach(test => {

        const anahtar = test.test_adi.toLocaleLowerCase("tr-TR");

        testAdlari.set(anahtar, test.test_adi);

    });

    const siraliAdlar = [...testAdlari.entries()].sort(
        (a, b) => a[1].localeCompare(b[1], "tr")
    );

    siraliAdlar.forEach(([anahtar, ad]) => {

        const secenek = document.createElement("option");

        secenek.value = anahtar;
        secenek.textContent = ad;

        testFiltre.appendChild(secenek);

    });

    if (testAdlari.has(seciliTest)) {
        testFiltre.value = seciliTest;
    }

}

// Hasta adını bul

function hastaAdiBul(id) {

    return hastalar.find(hasta => hasta.id === id).ad;

}

// Tarih biçimlendirme

function tarihBicimlendir(tarih) {

    return tarih.split("-").reverse().join(".");

}

// İstatistikleri güncelle

function istatistikleriGuncelle(liste) {

    const bugun = tarihOlustur();

    document.getElementById("toplam-test").textContent =
        testler.length;

    document.getElementById("bugunku-test").textContent =
        testler.filter(
            test => test.tarih === bugun
        ).length;

    document.getElementById("test-yapilan-hasta").textContent =
        new Set(
            testler.map(test => test.hasta_id)
        ).size;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${testler.length} laboratuvar kaydı gösteriliyor.`;

}

// Testleri listele

function testleriListele(liste = testler) {

    tablo.replaceChildren();

    const siraliListe = [...liste].sort((a, b) =>
        b.tarih.localeCompare(a.tarih) || b.id - a.id
    );

    siraliListe.forEach(test => {

        const satir = document.createElement("tr");

        const bilgiler = [
            test.id,
            hastaAdiBul(test.hasta_id),
            test.test_adi,
            test.sonuc,
            tarihBicimlendir(test.tarih)
        ];

        bilgiler.forEach(bilgi => {

            const hucre = document.createElement("td");

            hucre.textContent = bilgi;

            satir.appendChild(hucre);

        });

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
                testGoruntule(test.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () =>
                testDuzenle(test.id));

        islemHucre.querySelector(".sil")
            .addEventListener("click", () =>
                testSil(test.id));

        satir.appendChild(islemHucre);

        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    Laboratuvar kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Arama ve filtreleme

function testAra() {

    const kelime = arama.value.trim()
        .toLocaleLowerCase("tr-TR");

    const tarih = tarihFiltre.value;
    const testTuru = testFiltre.value;

    const sonuc = testler.filter(test => {

        const bilgiler = (
            hastaAdiBul(test.hasta_id) + " " +
            test.test_adi
        ).toLocaleLowerCase("tr-TR");

        return bilgiler.includes(kelime) &&
            (!tarih || test.tarih === tarih) &&
            (!testTuru ||
                test.test_adi.toLocaleLowerCase("tr-TR") === testTuru);

    });

    testleriListele(sonuc);

}

arama.addEventListener("input", testAra);
tarihFiltre.addEventListener("change", testAra);
testFiltre.addEventListener("change", testAra);

// Filtreleri temizle

document.getElementById("filtre-temizle")
    .addEventListener("click", function () {

        arama.value = "";
        tarihFiltre.value = "";
        testFiltre.value = "";

        testAra();

    });

// Form alanlarını ayarla

function alanlariAyarla(kilitli) {

    testHasta.disabled = kilitli;
    testAdi.readOnly = kilitli;
    testSonuc.readOnly = kilitli;
    testTarih.readOnly = kilitli;

    kaydetDugmesi.hidden = kilitli;

    formHatasi.classList.add("d-none");

}

// Yeni test sonucu oluşturma

document.getElementById("yeni-test")
    .addEventListener("click", function () {

        form.reset();

        testId.value = "";

        testTarih.value = tarihOlustur();
        testTarih.max = tarihOlustur();

        modalBaslik.textContent = "Yeni Test Sonucu";

        alanlariAyarla(false);

        testModal.show();

    });

// Test bilgilerini forma aktar

function formuDoldur(test) {

    testId.value = test.id;
    testHasta.value = test.hasta_id;
    testAdi.value = test.test_adi;
    testSonuc.value = test.sonuc;
    testTarih.value = test.tarih;

}

// Test sonucu görüntüleme

function testGoruntule(id) {

    const test = testler.find(
        test => test.id === id
    );

    formuDoldur(test);

    modalBaslik.textContent = "Test Sonucu Bilgileri";

    alanlariAyarla(true);

    testModal.show();

}

// Test sonucu düzenleme

function testDuzenle(id) {

    const test = testler.find(
        test => test.id === id
    );

    formuDoldur(test);

    testTarih.max = tarihOlustur();

    modalBaslik.textContent = "Test Sonucunu Düzenle";

    alanlariAyarla(false);

    testModal.show();

}

// Hata mesajı göster

function hataGoster(mesaj) {

    formHatasi.textContent = mesaj;

    formHatasi.classList.remove("d-none");

}

// Test ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    formHatasi.classList.add("d-none");

    const id = Number(testId.value);
    const hastaId = Number(testHasta.value);
    const ad = testAdi.value.trim();
    const sonuc = testSonuc.value.trim();
    const tarih = testTarih.value;

    // Hasta kontrolü

    if (!hastalar.some(hasta => hasta.id === hastaId)) {

        hataGoster("Lütfen geçerli bir hasta seçiniz.");

        return;

    }

    // Test adı kontrolü

    if (!ad || ad.length > 100) {

        hataGoster("Geçerli bir test adı giriniz.");

        return;

    }

    // Test sonucu kontrolü

    if (!sonuc || sonuc.length > 200) {

        hataGoster("Geçerli bir test sonucu giriniz.");

        return;

    }

    // Tarih kontrolü

    if (!tarih || tarih > tarihOlustur()) {

        hataGoster(
            "Gelecek tarihli test sonucu kaydedilemez."
        );

        return;

    }

    const testBilgileri = {
        id: id || sonrakiId++,
        hasta_id: hastaId,
        test_adi: ad,
        sonuc: sonuc,
        tarih: tarih
    };

    if (id) {

        const sira = testler.findIndex(
            test => test.id === id
        );

        testler[sira] = testBilgileri;

    } else {

        testler.push(testBilgileri);

    }

    testModal.hide();

    testSecenekleriOlustur();

    testAra();

});

// Test silme penceresi

function testSil(id) {

    silinecekId = id;

    const test = testler.find(
        test => test.id === id
    );

    document.getElementById("sil-mesaji").textContent =
        `${hastaAdiBul(test.hasta_id)} isimli hastanın ` +
        `${test.test_adi} test sonucunu silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        testler = testler.filter(
            test => test.id !== silinecekId
        );

        silinecekId = null;

        silModal.hide();

        testSecenekleriOlustur();

        testAra();

    });

// Sayfa açıldığında çalıştır

hastaSecenekleriOlustur();
testSecenekleriOlustur();
testleriListele();  