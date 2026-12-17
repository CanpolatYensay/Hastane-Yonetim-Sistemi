CREATE DATABASE HastaneDB;
GO

USE HastaneDB;
GO



--Tabloların oluşturulması


-- Klinik tablosu
CREATE TABLE Klinik (
    klinik_id INT            IDENTITY (1, 1) PRIMARY KEY,
    ad        NVARCHAR (100) NOT NULL UNIQUE
);


-- Uzmanlik tablosu
CREATE TABLE Uzmanlik (
    uzmanlik_id  INT            IDENTITY (1, 1) PRIMARY KEY,
    uzmanlik_adi NVARCHAR (100) NOT NULL UNIQUE
);


-- Hasta tablosu
CREATE TABLE Hasta (
    hasta_id     INT           IDENTITY (1, 1) PRIMARY KEY,
    ad           NVARCHAR (50) NOT NULL,
    soyad        NVARCHAR (50) NOT NULL,
    tc           CHAR (11)     NOT NULL UNIQUE,
    dogum_tarihi DATE          NOT NULL,
    telefon      VARCHAR (15) 
);



-- Ilac tablosu
CREATE TABLE Ilac (
    ilac_id INT            IDENTITY (1, 1) PRIMARY KEY,
    ad      NVARCHAR (100) NOT NULL,
    stok    INT            DEFAULT 0 NOT NULL CHECK (stok >= 0)
);



-- Kullanici tablosu
CREATE TABLE Kullanici (
    kullanici_id  INT           IDENTITY (1, 1) PRIMARY KEY,
    kullanici_adi NVARCHAR (50) NOT NULL UNIQUE,
    sifre_hash    VARCHAR (255) NOT NULL,
    rol           NVARCHAR (20) NOT NULL CHECK (rol IN ('Yonetici', 'Doktor', 'Sekreter'))
);




-- Doktor tablosu
CREATE TABLE Doktor (
    doktor_id   INT           IDENTITY (1, 1) PRIMARY KEY,
    ad          NVARCHAR (50) NOT NULL,
    soyad       NVARCHAR (50) NOT NULL,
    uzmanlik_id INT           NOT NULL,
    klinik_id   INT           NOT NULL,
    FOREIGN KEY (uzmanlik_id) REFERENCES Uzmanlik (uzmanlik_id),
    FOREIGN KEY (klinik_id) REFERENCES Klinik (klinik_id)
);



-- Randevu tablosu
CREATE TABLE Randevu (
    randevu_id INT      IDENTITY (1, 1) PRIMARY KEY,
    hasta_id   INT      NOT NULL,
    doktor_id  INT      NOT NULL,
    tarih      DATE     NOT NULL,
    saat       TIME (0) NOT NULL,
    FOREIGN KEY (hasta_id) REFERENCES Hasta (hasta_id),
    FOREIGN KEY (doktor_id) REFERENCES Doktor (doktor_id),
    UNIQUE (doktor_id, tarih, saat)
);



-- Ameliyat tablosu
CREATE TABLE Ameliyat (
    ameliyat_id INT      IDENTITY (1, 1) PRIMARY KEY,
    hasta_id    INT      NOT NULL,
    doktor_id   INT      NOT NULL,
    tarih       DATE     NOT NULL,
    saat        TIME (0) NOT NULL,
    FOREIGN KEY (hasta_id) REFERENCES Hasta (hasta_id),
    FOREIGN KEY (doktor_id) REFERENCES Doktor (doktor_id)
);


-- Recete tablosu
CREATE TABLE Recete (
    recete_id INT  IDENTITY (1, 1) PRIMARY KEY,
    hasta_id  INT  NOT NULL,
    doktor_id INT  NOT NULL,
    tarih     DATE NOT NULL,
    FOREIGN KEY (hasta_id) REFERENCES Hasta (hasta_id),
    FOREIGN KEY (doktor_id) REFERENCES Doktor (doktor_id)
);



-- ReceteDetay tablosu
CREATE TABLE ReceteDetay (
    recete_id INT NOT NULL,
    ilac_id   INT NOT NULL,
    adet      INT NOT NULL CHECK (adet > 0),
    PRIMARY KEY (recete_id, ilac_id),
    FOREIGN KEY (recete_id) REFERENCES Recete (recete_id),
    FOREIGN KEY (ilac_id) REFERENCES Ilac (ilac_id)
);



-- Yatak tablosu
CREATE TABLE Yatak (
    yatak_id  INT           IDENTITY (1, 1) PRIMARY KEY,
    klinik_id INT           NOT NULL,
    durum     NVARCHAR (10) DEFAULT N'Boş' NOT NULL,
    FOREIGN KEY (klinik_id) REFERENCES Klinik (klinik_id),
    CHECK (durum IN (N'Boş', N'Dolu'))
);



-- LabSonucu tablosu
CREATE TABLE LabSonucu (
    lab_id   INT            IDENTITY (1, 1) PRIMARY KEY,
    hasta_id INT            NOT NULL,
    test_adi NVARCHAR (100) NOT NULL,
    sonuc    NVARCHAR (200) NOT NULL,
    tarih    DATE           NOT NULL,
    FOREIGN KEY (hasta_id) REFERENCES Hasta (hasta_id)
);



-- Fatura tablosu
CREATE TABLE Fatura (
    fatura_id INT             IDENTITY (1, 1) PRIMARY KEY,
    hasta_id  INT             NOT NULL,
    tutar     DECIMAL (10, 2) NOT NULL CHECK (tutar >= 0),
    durum     NVARCHAR (20)   DEFAULT N'Ödenmedi' NOT NULL,
    FOREIGN KEY (hasta_id) REFERENCES Hasta (hasta_id),
    CHECK (durum IN (N'Ödendi', N'Ödenmedi'))
);



-- Sigorta tablosu
CREATE TABLE Sigorta (
    sigorta_id    INT            IDENTITY (1, 1) PRIMARY KEY,
    hasta_id      INT            NOT NULL,
    sirket        NVARCHAR (100) NOT NULL,
    kapsama_orani INT            NOT NULL,
    FOREIGN KEY (hasta_id) REFERENCES Hasta (hasta_id),
    CHECK (kapsama_orani BETWEEN 0 AND 100)
);




USE HastaneDB;
GO

-- Klinik kayıtları
INSERT INTO Klinik (ad)
VALUES
(N'Kardiyoloji'),
(N'Nöroloji'),
(N'Ortopedi'),
(N'Dahiliye'),
(N'Genel Cerrahi');

-- Uzmanlık kayıtları
INSERT INTO Uzmanlik (uzmanlik_adi)
VALUES
(N'Kardiyoloji Uzmanı'),
(N'Nöroloji Uzmanı'),
(N'Ortopedi Uzmanı'),
(N'Dahiliye Uzmanı'),
(N'Genel Cerrahi Uzmanı');

-- Hasta kayıtları
INSERT INTO Hasta (ad, soyad, tc, dogum_tarihi, telefon)
VALUES
(N'Ahmet', N'Yılmaz', '00000000001', '1998-05-12', '05000000001'),
(N'Mehmet', N'Kaya', '00000000002', '1985-08-20', '05000000002'),
(N'Ayşe', N'Demir', '00000000003', '2001-03-15', '05000000003'),
(N'Fatma', N'Çelik', '00000000004', '1975-11-10', '05000000004'),
(N'Ali', N'Şahin', '00000000005', '1995-07-25', '05000000005');

-- İlaç kayıtları
INSERT INTO Ilac (ad, stok)
VALUES
(N'Parol', 100),
(N'Majezik', 75),
(N'Augmentin', 50),
(N'Arveles', 40),
(N'Vitamin D', 80);





-- Tablo isimlerini listeleme
SELECT   name
FROM     sys.tables
ORDER BY name;

-- Tablo sayısı kontrolü
SELECT COUNT(*) AS tablo_sayisi
FROM   sys.tables;