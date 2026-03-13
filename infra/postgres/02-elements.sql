-- İlkin sifariş statusları
INSERT INTO order_statuses (name)
SELECT 'yeni'
WHERE NOT EXISTS (
    SELECT 1 FROM order_statuses WHERE name = 'yeni'
);

INSERT INTO order_statuses (name)
SELECT 'təsdiqləndi'
WHERE NOT EXISTS (
    SELECT 1 FROM order_statuses WHERE name = 'təsdiqləndi'
);

INSERT INTO order_statuses (name)
SELECT 'çatdırıldı'
WHERE NOT EXISTS (
    SELECT 1 FROM order_statuses WHERE name = 'çatdırıldı'
);

INSERT INTO order_statuses (name)
SELECT 'ləğv'
WHERE NOT EXISTS (
    SELECT 1 FROM order_statuses WHERE name = 'ləğv'
);