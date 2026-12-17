USE HastaneDB;
GO


-- Fatura ödeme prosedürü
CREATE PROCEDURE FaturaKapat
@fatura_id INT
AS
BEGIN
    UPDATE Fatura
    SET    durum = N'Ödendi'
    WHERE  fatura_id = @fatura_id;
END
GO



-- Fatura ödeme prosedürü test
EXEC FaturaKapat @fatura_id = 4;
SELECT *
FROM   Fatura;

UPDATE Fatura
SET    durum = N'Ödenmedi'
WHERE  fatura_id = 4;