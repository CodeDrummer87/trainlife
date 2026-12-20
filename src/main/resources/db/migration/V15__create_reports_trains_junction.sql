CREATE TABLE IF NOT EXISTS reports_trains (
    report_id BIGINT NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
    train_id BIGINT NOT NULL REFERENCES trains(id) ON DELETE CASCADE,
    PRIMARY KEY (report_id, train_id)
);

CREATE INDEX idx_reports_trains_train ON reports_trains(train_id);
