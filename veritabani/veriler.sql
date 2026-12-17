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
(N'Arveles', 25),
(N'Vitamin D', 80);




-- Doktor kayıtları
INSERT  INTO Doktor (
    ad,
    soyad,
    uzmanlik_id,
    klinik_id
)
VALUES              (N'Murat', N'Yıldız', 1, 1),
                    (N'Elif', N'Arslan', 2, 2),
                    (N'Burak', N'Koç', 3, 3),
                    (N'Zeynep', N'Aydın', 4, 4),
                    (N'Emre', N'Öztürk', 5, 5);





-- Randevu kayıtları
INSERT  INTO Randevu (
    hasta_id,
    doktor_id,
    tarih,
    saat
)
VALUES               (1, 1, '2026-12-21', '09:00'),
                     (2, 2, '2026-12-21', '10:00'),
                     (3, 3, '2026-12-22', '11:00'),
                     (4, 4, '2026-12-22', '13:00'),
                     (5, 5, '2026-12-23', '14:00');





-- Ameliyat kayıtları
INSERT  INTO Ameliyat (
    hasta_id,
    doktor_id,
    tarih,
    saat
)
VALUES                (1, 1, '2026-12-24', '09:00'),
                      (3, 3, '2026-12-24', '11:00'),
                      (5, 5, '2026-12-25', '10:00');



-- Reçete kayıtları
INSERT  INTO Recete (
    hasta_id,
    doktor_id,
    tarih
)
VALUES              (1, 1, '2026-12-15'),
                    (2, 2, '2026-12-15'),
                    (3, 3, '2026-12-16'),
                    (4, 4, '2026-12-16'),
                    (5, 5, '2026-12-17');




-- Reçete detay kayıtları
INSERT  INTO ReceteDetay (
    recete_id,
    ilac_id,
    adet
)
VALUES                   (1, 1, 2),
                         (1, 5, 1),
                         (2, 2, 1),
                         (3, 3, 2),
                         (4, 4, 1),
                         (5, 1, 1),
                         (5, 5, 2);



-- Yatak kayıtları
INSERT  INTO Yatak (
    klinik_id,
    durum
)
VALUES             (1, N'Boş'),
                   (1, N'Dolu'),
                   (2, N'Boş'),
                   (2, N'Dolu'),
                   (3, N'Boş'),
                   (3, N'Dolu'),
                   (4, N'Boş'),
                   (4, N'Boş'),
                   (5, N'Dolu'),
                   (5, N'Boş');




-- Laboratuvar kayıtları
INSERT  INTO LabSonucu (
    hasta_id,
    test_adi,
    sonuc,
    tarih
)
VALUES                 (1, N'Kan Sayımı', N'Normal', '2026-12-15'),
                       (2, N'Kan Şekeri', N'110 mg/dL', '2026-12-15'),
                       (3, N'Kolesterol', N'180 mg/dL', '2026-12-16'),
                       (4, N'İdrar Testi', N'Normal', '2026-12-16'),
                       (5, N'Hemoglobin', N'14 g/dL', '2026-12-17');




-- Fatura kayıtları
INSERT  INTO Fatura (
    hasta_id,
    tutar,
    durum
)
VALUES              (1, 1500, N'Ödendi'),
                    (2, 2000, N'Ödenmedi'),
                    (3, 3500, N'Ödendi'),
                    (4, 1000, N'Ödenmedi'),
                    (5, 2500, N'Ödenmedi');




-- Sigorta kayıtları
INSERT  INTO Sigorta (
    hasta_id,
    sirket,
    kapsama_orani
)
VALUES               (1, N'SGK', 80),
                     (2, N'Allianz', 90),
                     (3, N'SGK', 80),
                     (4, N'Anadolu Sigorta', 70),
                     (5, N'AXA Sigorta', 85);






-- Örnek verileri göüntülemek için SELECT sorguları
SELECT *
FROM   Doktor;

SELECT *
FROM   Randevu;

SELECT *
FROM   Ameliyat;

SELECT *
FROM   Recete;

SELECT *
FROM   ReceteDetay;

SELECT *
FROM   Yatak;

SELECT *
FROM   LabSonucu;

SELECT *
FROM   Fatura;

SELECT *
FROM   Sigorta;




