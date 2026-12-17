USE HastaneDB;
GO

-- Randevu bilgileri;
CREATE VIEW RandevuBilgileri
AS
SELECT R.randevu_id,
       H.ad AS hasta_adi,
       H.soyad AS hasta_soyadi,
       D.ad AS doktor_adi,
       D.soyad AS doktor_soyadi,
       K.ad AS klinik_adi,
       R.tarih,
       R.saat
FROM   Randevu AS R
       INNER JOIN
       Hasta AS H
       ON R.hasta_id = H.hasta_id
       INNER JOIN
       Doktor AS D
       ON R.doktor_id = D.doktor_id
       INNER JOIN
       Klinik AS K
       ON D.klinik_id = K.klinik_id;
GO

-- Hasta fatura bilgileri
CREATE VIEW HastaFaturaBilgileri
AS
SELECT F.fatura_id,
       H.ad AS hasta_adi,
       H.soyad AS hasta_soyadi,
       F.tutar,
       F.durum
FROM   Fatura AS F
       INNER JOIN
       Hasta AS H
       ON F.hasta_id = H.hasta_id;
GO

-- View Test
SELECT *
FROM   RandevuBilgileri;