CREATE TABLE IF NOT EXISTS trains (
    id BIGSERIAL PRIMARY KEY,
    locomotive_id BIGINT NOT NULL,
    loco_data VARCHAR(80) NOT NULL,
    route VARCHAR(100) NOT NULL,
    is_train BOOLEAN NOT NULL DEFAULT true,
    is_DIT BOOLEAN NOT NULL DEFAULT false,
    is_LER BOOLEAN NOT NULL DEFAULT false,
    number VARCHAR(9),
    departure VARCHAR(16),
    data VARCHAR(80),
    brake_test TEXT NOT NULL,
    passed_stations TEXT,
    limits TEXT,
    notes TEXT,
    stops TEXT,
    arrival VARCHAR(16),

    FOREIGN KEY (locomotive_id) REFERENCES locomotives(id) ON DELETE SET NULL
);