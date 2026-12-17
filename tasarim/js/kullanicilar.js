// Örnek kullanıcı kayıtları

let kullanicilar = [
    {
        id: 1,
        kullanici_adi: "admin",
        rol: "Yonetici"
    },
    {
        id: 2,
        kullanici_adi: "ali.kaya",
        rol: "Doktor"
    },
    {
        id: 3,
        kullanici_adi: "elif.celik",
        rol: "Doktor"
    },
    {
        id: 4,
        kullanici_adi: "murat.akin",
        rol: "Doktor"
    },
    {
        id: 5,
        kullanici_adi: "selin.yildiz",
        rol: "Doktor"
    },
    {
        id: 6,
        kullanici_adi: "sekreter01",
        rol: "Sekreter"
    },
    {
        id: 7,
        kullanici_adi: "sekreter02",
        rol: "Sekreter"
    }
];

let sonrakiId = 8;
let silinecekId = null;

// HTML elemanları

const tablo = document.getElementById("kullanici-tablosu");
const arama = document.getElementById("kullanici-arama");
const form = document.getElementById("kullanici-formu");

const rolFiltre = document.getElementById("rol-filtre");

const kullaniciId = document.getElementById("kullanici-id");
const kullaniciAdi = document.getElementById("kullanici-adi");
const kullaniciSifre = document.getElementById("kullanici-sifre");
const sifreTekrar = document.getElementById("sifre-tekrar");
const kullaniciRol = document.getElementById("kullanici-rol");

const sifreAlanlari = document.getElementById("sifre-alanlari");
const sifreAciklama = document.getElementById("sifre-aciklama");
const rolAciklama = document.getElementById("rol-aciklama");

const modalBaslik = document.getElementById("modal-baslik");
const kaydetDugmesi = document.getElementById("kaydet-dugmesi");
const formHatasi = document.getElementById("form-hatasi");

const kullaniciModal = new bootstrap.Modal(
    document.getElementById("kullaniciModal")
);

const silModal = new bootstrap.Modal(
    document.getElementById("silModal")
);

// Rol bilgileri

const roller = {
    Yonetici: {
        ad: "Yönetici",
        sinif: "yonetici",
        aciklama: "Sistem yönetimi ve kullanıcı işlemlerinden sorumludur."
    },

    Doktor: {
        ad: "Doktor",
        sinif: "doktor",
        aciklama: "Hasta ve sağlık işlemlerinden sorumludur."
    },

    Sekreter: {
        ad: "Sekreter",
        sinif: "sekreter",
        aciklama: "Hasta kayıtları, randevu ve idari işlemlerden sorumludur."
    }
};

// Yönetici sayısını bul

function yoneticiSayisiBul() {

    return kullanicilar.filter(
        kullanici => kullanici.rol === "Yonetici"
    ).length;

}

// Son yönetici kontrolü

function sonYoneticiMi(kullanici) {

    return kullanici.rol === "Yonetici" &&
        yoneticiSayisiBul() === 1;

}

// İstatistikleri güncelle

function istatistikleriGuncelle(liste) {

    document.getElementById("toplam-kullanici").textContent =
        kullanicilar.length;

    document.getElementById("toplam-yonetici").textContent =
        yoneticiSayisiBul();

    document.getElementById("toplam-doktor").textContent =
        kullanicilar.filter(
            kullanici => kullanici.rol === "Doktor"
        ).length;

    document.getElementById("toplam-sekreter").textContent =
        kullanicilar.filter(
            kullanici => kullanici.rol === "Sekreter"
        ).length;

    document.getElementById("kayit-bilgisi").textContent =
        `${liste.length} / ${kullanicilar.length} kullanıcı kaydı gösteriliyor.`;

}

// Kullanıcıları listele

function kullanicilariListele(liste = kullanicilar) {

    tablo.replaceChildren();

    liste.forEach(kullanici => {

        const satir = document.createElement("tr");

        // Kullanıcı ID

        const idHucre = document.createElement("td");

        idHucre.textContent = kullanici.id;

        satir.appendChild(idHucre);

        // Kullanıcı adı ve simgesi

        const adHucre = document.createElement("td");
        const kullaniciAlan = document.createElement("div");

        kullaniciAlan.className = "kullanici-tablo-alani";

        const simge = document.createElement("div");

        simge.className = "kullanici-tablo-simge";
        simge.innerHTML = '<i class="bi bi-person"></i>';

        const ad = document.createElement("span");

        ad.textContent = kullanici.kullanici_adi;

        kullaniciAlan.appendChild(simge);
        kullaniciAlan.appendChild(ad);

        adHucre.appendChild(kullaniciAlan);
        satir.appendChild(adHucre);

        // Rol etiketi

        const rolHucre = document.createElement("td");
        const rolEtiketi = document.createElement("span");

        rolEtiketi.className =
            "kullanici-rol-etiketi " +
            roller[kullanici.rol].sinif;

        rolEtiketi.textContent =
            roller[kullanici.rol].ad;

        rolHucre.appendChild(rolEtiketi);
        satir.appendChild(rolHucre);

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
                kullaniciGoruntule(kullanici.id));

        islemHucre.querySelector(".duzenle")
            .addEventListener("click", () =>
                kullaniciDuzenle(kullanici.id));

        const silDugmesi = islemHucre.querySelector(".sil");

        silDugmesi.disabled = sonYoneticiMi(kullanici);

        if (sonYoneticiMi(kullanici)) {

            silDugmesi.title = "Son yönetici silinemez.";

        }

        silDugmesi.addEventListener("click", () =>
            kullaniciSil(kullanici.id));

        satir.appendChild(islemHucre);

        tablo.appendChild(satir);

    });

    if (liste.length === 0) {

        tablo.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-muted py-4">
                    Kullanıcı kaydı bulunamadı.
                </td>
            </tr>
        `;

    }

    istatistikleriGuncelle(liste);

}

// Arama ve filtreleme

function kullaniciAra() {

    const kelime = arama.value.trim()
        .toLocaleLowerCase("tr-TR");

    const rol = rolFiltre.value;

    const sonuc = kullanicilar.filter(kullanici => {

        return kullanici.kullanici_adi
            .toLocaleLowerCase("tr-TR")
            .includes(kelime) &&
            (!rol || kullanici.rol === rol);

    });

    kullanicilariListele(sonuc);

}

arama.addEventListener("input", kullaniciAra);
rolFiltre.addEventListener("change", kullaniciAra);

// Filtreleri temizle

document.getElementById("filtre-temizle")
    .addEventListener("click", function () {

        arama.value = "";
        rolFiltre.value = "";

        kullaniciAra();

    });

// Rol açıklamasını güncelle

function rolAciklamasiGuncelle() {

    rolAciklama.textContent =
        roller[kullaniciRol.value].aciklama;

}

kullaniciRol.addEventListener(
    "change",
    rolAciklamasiGuncelle
);

// Form alanlarını ayarla

function alanlariAyarla(kilitli, yeniKayit = false) {

    kullaniciAdi.readOnly = kilitli;
    kullaniciRol.disabled = kilitli;

    sifreAlanlari.hidden = kilitli;

    kullaniciSifre.disabled = kilitli;
    sifreTekrar.disabled = kilitli;

    kullaniciSifre.required = yeniKayit && !kilitli;
    sifreTekrar.required = yeniKayit && !kilitli;

    kaydetDugmesi.hidden = kilitli;

    kullaniciSifre.value = "";
    sifreTekrar.value = "";

    formHatasi.classList.add("d-none");

}

// Yeni kullanıcı oluşturma

document.getElementById("yeni-kullanici")
    .addEventListener("click", function () {

        form.reset();

        kullaniciId.value = "";

        kullaniciRol.value = "Sekreter";

        modalBaslik.textContent = "Yeni Kullanıcı";

        sifreAciklama.textContent =
            "En az 8 karakter olmalıdır.";

        alanlariAyarla(false, true);

        rolAciklamasiGuncelle();

        kullaniciModal.show();

    });

// Kullanıcı bilgilerini forma aktar

function formuDoldur(kullanici) {

    kullaniciId.value = kullanici.id;

    kullaniciAdi.value = kullanici.kullanici_adi;

    kullaniciRol.value = kullanici.rol;

    rolAciklamasiGuncelle();

}

// Kullanıcı görüntüleme

function kullaniciGoruntule(id) {

    const kullanici = kullanicilar.find(
        kullanici => kullanici.id === id
    );

    formuDoldur(kullanici);

    modalBaslik.textContent = "Kullanıcı Bilgileri";

    alanlariAyarla(true);

    kullaniciModal.show();

}

// Kullanıcı düzenleme

function kullaniciDuzenle(id) {

    const kullanici = kullanicilar.find(
        kullanici => kullanici.id === id
    );

    formuDoldur(kullanici);

    modalBaslik.textContent = "Kullanıcıyı Düzenle";

    sifreAciklama.textContent =
        "Şifre değişmeyecekse boş bırakınız.";

    alanlariAyarla(false);

    if (sonYoneticiMi(kullanici)) {

        kullaniciRol.disabled = true;

        rolAciklama.textContent =
            "Son yönetici hesabının rolü değiştirilemez.";

    }

    kullaniciModal.show();

}

// Hata mesajı göster

function hataGoster(mesaj) {

    formHatasi.textContent = mesaj;

    formHatasi.classList.remove("d-none");

}

// Kullanıcı ekleme ve güncelleme

form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (kaydetDugmesi.hidden) {
        return;
    }

    formHatasi.classList.add("d-none");

    const id = Number(kullaniciId.value);
    const ad = kullaniciAdi.value.trim();
    const sifre = kullaniciSifre.value;
    const tekrar = sifreTekrar.value;
    const rol = kullaniciRol.value;

    // Kullanıcı adı kontrolü

    if (!ad || ad.length > 50) {

        hataGoster("Geçerli bir kullanıcı adı giriniz.");

        return;

    }

    // Tekrarlanan kullanıcı adı kontrolü

    const ayniKullanici = kullanicilar.some(kullanici =>

        kullanici.kullanici_adi
            .toLocaleLowerCase("tr-TR") ===
        ad.toLocaleLowerCase("tr-TR") &&

        kullanici.id !== id

    );

    if (ayniKullanici) {

        hataGoster("Bu kullanıcı adı zaten kullanılmaktadır.");

        return;

    }

    // Şifre kontrolü

    if (!id || sifre || tekrar) {

        if (sifre.length < 8 || sifre.length > 128) {

            hataGoster(
                "Şifre 8 ile 128 karakter arasında olmalıdır."
            );

            return;

        }

        if (sifre !== tekrar) {

            hataGoster("Girilen şifreler eşleşmiyor.");

            return;

        }

    }

    // Rol kontrolü

    if (!["Yonetici", "Doktor", "Sekreter"].includes(rol)) {

        hataGoster("Geçerli bir kullanıcı rolü seçiniz.");

        return;

    }

    // Son yönetici kontrolü

    if (id) {

        const mevcutKullanici = kullanicilar.find(
            kullanici => kullanici.id === id
        );

        if (
            sonYoneticiMi(mevcutKullanici) &&
            rol !== "Yonetici"
        ) {

            hataGoster(
                "Son yönetici hesabının rolü değiştirilemez."
            );

            return;

        }

    }

    // Şifreler örnek kullanıcı dizisine kaydedilmez

    const kullaniciBilgileri = {
        id: id || sonrakiId++,
        kullanici_adi: ad,
        rol: rol
    };

    if (id) {

        const sira = kullanicilar.findIndex(
            kullanici => kullanici.id === id
        );

        kullanicilar[sira] = kullaniciBilgileri;

    } else {

        kullanicilar.push(kullaniciBilgileri);

    }

    kullaniciSifre.value = "";
    sifreTekrar.value = "";

    kullaniciModal.hide();

    kullaniciAra();

});

// Kullanıcı silme penceresi

function kullaniciSil(id) {

    const kullanici = kullanicilar.find(
        kullanici => kullanici.id === id
    );

    if (sonYoneticiMi(kullanici)) {

        return;

    }

    silinecekId = id;

    document.getElementById("sil-mesaji").textContent =
        `${kullanici.kullanici_adi} isimli kullanıcı hesabını ` +
        `silmek istediğinize emin misiniz?`;

    silModal.show();

}

// Silme işlemini onayla

document.getElementById("sil-onay")
    .addEventListener("click", function () {

        const kullanici = kullanicilar.find(
            kullanici => kullanici.id === silinecekId
        );

        if (kullanici && !sonYoneticiMi(kullanici)) {

            kullanicilar = kullanicilar.filter(
                kullanici => kullanici.id !== silinecekId
            );

        }

        silinecekId = null;

        silModal.hide();

        kullaniciAra();

    });

// Pencere kapandığında şifre alanlarını temizle

document.getElementById("kullaniciModal")
    .addEventListener("hidden.bs.modal", function () {

        kullaniciSifre.value = "";
        sifreTekrar.value = "";

    });

// Sayfa açıldığında çalıştır

kullanicilariListele();