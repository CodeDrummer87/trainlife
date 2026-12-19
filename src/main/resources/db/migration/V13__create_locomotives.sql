CREATE TABLE IF NOT EXISTS locomotives (
    id BIGSERIAL PRIMARY KEY,
    type_id BIGINT NOT NULL,
    series_id BIGINT NOT NULL,
    number VARCHAR(9) NOT NULL,
    depot_id BIGINT NOT NULL,
    shoes VARCHAR(9) NOT NULL,

    FOREIGN KEY (type_id) REFERENCES locomotive_types(id) ON DELETE SET NULL,
    FOREIGN KEY (series_id) REFERENCES locomotive_series(id) ON DELETE SET NULL,
    FOREIGN KEY (depot_id) REFERENCES locomotive_depots(id) ON DELETE SET NULL
);