--a--
SELECT c.full_name AS customer, r.full_name AS recipient, t.amount, t.fee, t.total, t.status
FROM transfers t 
INNER JOIN customers c 
ON t.customer_id = c.id
INNER JOIN recipients r
ON t.customer_id = r.customer_id
AND t.recipient_id = r.id
WHERE t.status = 'PENDING'
AND t.created_at < NOW() - INTERVAL '1 hour'
ORDER BY t.created_at ASC;

--b--
SELECT c.full_name AS customer , SUM(t.amount) AS total_amount, SUM(T.fee) AS total_fees
FROM customers c
INNER JOIN transfers t 
ON c.id = t.customer_id
WHERE t.created_at >= DATE_TRUNC('month', CURRENT_DATE)
AND t.created_at < DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
GROUP BY c.id, c.full_name
ORDER BY total_amount DESC;

--c--
SELECT c.full_name
FROM customers c
WHERE NOT EXISTS (
    SELECT 1
    FROM transfers t
    WHERE t.customer_id = c.id
);