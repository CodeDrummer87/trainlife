CREATE TABLE IF NOT EXISTS trains (
    id BIGSERIAL PRIMARY KEY,
    report_id BIGINT NOT NULL,
    locomotive_id BIGINT NOT NULL,
    loco_data VARCHAR(80) NOT NULL,
    route VARCHAR(100) NOT NULL,
    train_type VARCHAR(5) NOT NULL,
    number VARCHAR(9),
    departure VARCHAR(16),
    data VARCHAR(80),
    brake_test TEXT NOT NULL,
    passed_stations TEXT,
    limits TEXT,
    notes TEXT,
    stops TEXT,
    arrival VARCHAR(16),

    FOREIGN KEY (report_id) REFERENCES reports(id) ON DELETE CASCADE,
    FOREIGN KEY (locomotive_id) REFERENCES locomotives(id) ON DELETE SET NULL
);