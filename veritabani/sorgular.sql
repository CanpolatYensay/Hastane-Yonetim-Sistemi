USE HastaneDB;
GO

-- Tüm hastaların listelenmesi
SELECT *
FROM   Hasta;

-- Hastaların alfabetik olarak sıralanması
SELECT   ad,
         soyad,
         telefon
FROM     Hasta
ORDER BY ad ASC;


-- Doktorların uzmanlık ve klinik bilgilerinin listelenmesi
SELECT D.ad,
       D.soyad,
       U.uzmanlik_adi,
       K.ad AS klinik
FROM   Doktor AS D
       INNER JOIN
       Uzmanlik AS U
       ON D.uzmanlik_id = U.uzmanlik_id
       INNER JOIN
       Klinik AS K
       ON D.klinik_id = K.klinik_id;




-- Her kliniğin doktor sayısının bulunması
SELECT   K.ad AS klinik,
         COUNT(D.doktor_id) AS doktor_sayisi
FROM     Klinik AS K
         LEFT OUTER JOIN
         Doktor AS D
         ON K.klinik_id = D.klinik_id
GROUP BY K.klinik_id, K.ad;


-- Belirli tarihler arasındaki randevular
SELECT *
FROM   Randevu
WHERE  tarih BETWEEN '2026-12-21' AND '2026-12-23';


-- Boş yatakların listelenmesi
SELECT Y.yatak_id,
       K.ad AS klinik,
       Y.durum
FROM   Yatak AS Y
       INNER JOIN
       Klinik AS K
       ON Y.klinik_id = K.klinik_id
WHERE  Y.durum = N'Boş';


-- Stoğu 15'nin altında olan ilaçlar
SELECT   ad,
         stok
FROM     Ilac
WHERE    stok < 30
ORDER BY stok ASC;



-- Ödenmemiş faturaların toplam tutarı
SELECT SUM(tutar) AS toplam_borc
FROM   Fatura
WHERE  durum = N'Ödenmedi';

-- Ortalama tutarın üzerindeki faturalar
SELECT *
FROM   Fatura
WHERE  tutar > (SELECT AVG(tutar)
                FROM   Fatura);



-- Birden fazla ilaç içeren reçeteler
SELECT   recete_id,
         COUNT(ilac_id) AS ilac_cesidi
FROM     ReceteDetay
GROUP BY recete_id
HAVING   COUNT(ilac_id) > 1;




