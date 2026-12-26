CREATE TABLE IF NOT EXISTS locomotive_photos (
    id              BIGSERIAL PRIMARY KEY,
    locomotive_id   BIGINT NOT NULL REFERENCES locomotives(id) ON DELETE CASCADE,
    storage_key     VARCHAR(512) NOT NULL,
    original_name   VARCHAR(255),
    mime_type       VARCHAR(100) NOT NULL,
    size_bytes      BIGINT NOT NULL,
    width           INTEGER,
    height          INTEGER,
    is_primary      BOOLEAN NOT NULL DEFAULT FALSE,
    uploaded_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    uploaded_by     BIGINT REFERENCES users(id)
);

CREATE INDEX idx_locomotive_photos_locomotive ON locomotive_photos(locomotive_id);
CREATE UNIQUE INDEX uq_locomotive_photos_storage_key ON locomotive_photos(storage_key);