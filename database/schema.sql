CREATE TABLE customers (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE recipients (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    account_number VARCHAR(34) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_recipient_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers(id)
        ON DELETE RESTRICT,

    CONSTRAINT uq_recipient_customer_id
        UNIQUE (customer_id, id)
);

CREATE TABLE transfers (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    recipient_id BIGINT NOT NULL,
    amount NUMERIC(12, 2) NOT NULL,
    fee NUMERIC(12, 2) NOT NULL,
    total NUMERIC(12, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_transfer_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_transfer_recipient
        FOREIGN KEY (customer_id, recipient_id)
        REFERENCES recipients(customer_id, id)
        ON DELETE RESTRICT,

    CONSTRAINT chk_transfer_amount
        CHECK (amount BETWEEN 10.00 AND 1000.00),

    CONSTRAINT chk_transfer_fee
        CHECK (fee = GREATEST(2.00, ROUND(amount * 0.03, 2))),

    CONSTRAINT chk_transfer_total
        CHECK (total = amount + fee),

    CONSTRAINT chk_transfer_status
        CHECK (status IN ('PENDING', 'PAID', 'FAILED', 'CANCELLED'))
);