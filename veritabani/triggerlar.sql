USE HastaneDB;
GO



-- Yatak durum kontrolü
CREATE TRIGGER YatakDurumKontrol
    ON Yatak
    AFTER UPDATE
    AS BEGIN
           IF UPDATE (durum)
               BEGIN
                   PRINT N'Yatak durumu güncellendi.';
               END
       END
GO


-- İlaç stok kontrolü
CREATE TRIGGER IlacStokKontrol
    ON Ilac
    AFTER INSERT, UPDATE
    AS BEGIN
           IF EXISTS (SELECT *
                      FROM   inserted
                      WHERE  stok < 10)
               BEGIN
                   PRINT N'Uyarı: İlaç stoğu kritik seviyede!';
               END
       END
GO

-- Ameliyat çakışma kontrolü
CREATE TRIGGER AmeliyatKontrol
    ON Ameliyat
    AFTER INSERT, UPDATE
    AS BEGIN
           IF EXISTS (SELECT   doktor_id,
                               tarih,
                               saat
                      FROM     Ameliyat
                      GROUP BY doktor_id, tarih, saat
                      HAVING   COUNT(*) > 1)
               BEGIN
                   ROLLBACK;
                   THROW 50001, N'Doktorun bu saatte başka bir ameliyatı var.', 1;
               END
       END
GO

-- Trigger listesi
SELECT name
FROM   sys.triggers;