CREATE TABLE IF NOT EXISTS reports (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    attending VARCHAR(26) NOT NULL,
    point VARCHAR(50) NOT NULL,
    handover_time VARCHAR(5) NOT NULL,

    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);