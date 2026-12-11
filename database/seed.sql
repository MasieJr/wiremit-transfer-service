-- Sample customers
INSERT INTO customers (full_name, email)
VALUES
    ('John Cena', 'john.cena@example.com'),
    ('Sarah Ndlovu', 'sarah.ndlovu@example.com'),
    ('Peter Parker', 'peter.parker@example.com'),
    ('Reece James', 'reece.james@example.com');

-- Sample recipients
INSERT INTO recipients (customer_id, full_name, account_number)
VALUES
    (1, 'Mary Poppins', '100000001'),
    (1, 'David Genaro', '100000002'),
    (2, 'Bob Marley', '200000001'),
    (2, 'Estevao Willian', '200000002'),
    (3, 'Tendai Ndoro', '300000001'),
    (3, 'James Bond', '300000002');

-- Sample transfers
INSERT INTO transfers (
    customer_id,
    recipient_id,
    amount,
    fee,
    total,
    status,
    created_at
)
VALUES
    -- John Cena
    (1, 1, 100.00, 3.00, 103.00, 'PENDING', CURRENT_TIMESTAMP - INTERVAL '2 hours'),
    (1, 2,  50.00, 2.00,  52.00, 'PAID', CURRENT_TIMESTAMP - INTERVAL '5 days'),
    (1, 1, 250.00, 7.50, 257.50, 'FAILED', CURRENT_TIMESTAMP - INTERVAL '3 days'),
    (1, 2,  75.00, 2.25,  77.25, 'CANCELLED', CURRENT_TIMESTAMP - INTERVAL '10 days'),

    -- Sarah Ndlovu
    (2, 3, 500.00, 15.00, 515.00, 'PAID', CURRENT_TIMESTAMP - INTERVAL '1 day'),
    (2, 4,  10.00,  2.00,  12.00, 'PENDING', CURRENT_TIMESTAMP - INTERVAL '3 hours'),
    (2, 3, 1000.00, 30.00, 1030.00, 'PAID', CURRENT_TIMESTAMP - INTERVAL '15 days'),

    -- Peter Parker
    (3, 5,  66.67, 2.00,  68.67, 'PENDING', CURRENT_TIMESTAMP - INTERVAL '30 minutes'),
    (3, 5, 200.00, 6.00, 206.00, 'FAILED', CURRENT_TIMESTAMP - INTERVAL '7 days'),
    (3, 6, 150.00, 4.50, 154.50, 'PAID', CURRENT_TIMESTAMP - INTERVAL '20 days');
