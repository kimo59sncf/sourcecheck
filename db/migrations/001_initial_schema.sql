-- SourceCheck — Schéma initial de base de données
-- PostgreSQL 16
-- Migration 001

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- Rôles et permissions
-- ============================================================
CREATE TABLE roles (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name        VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE permissions (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name        VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE role_permissions (
    role_id       UUID NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    permission_id UUID NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
    PRIMARY KEY (role_id, permission_id)
);

-- ============================================================
-- Utilisateurs
-- ============================================================
CREATE TABLE users (
    id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email              VARCHAR(255) NOT NULL UNIQUE,
    password_hash      VARCHAR(255) NOT NULL,
    full_name          VARCHAR(255),
    role_id            UUID REFERENCES roles(id) ON DELETE SET NULL,
    is_active          BOOLEAN NOT NULL DEFAULT TRUE,
    email_verified_at  TIMESTAMPTZ,
    last_login_at      TIMESTAMPTZ,
    created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role_id);

-- ============================================================
-- Vidéos et sources
-- ============================================================
CREATE TABLE videos (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    canonical_url   TEXT NOT NULL,
    platform        VARCHAR(50) NOT NULL,          -- youtube, tiktok, instagram, facebook
    external_id     VARCHAR(255),                  -- identifiant plateforme
    title           TEXT,
    description     TEXT,
    author_name     TEXT,
    author_url      TEXT,
    published_at    TIMESTAMPTZ,
    duration_seconds INTEGER,
    thumbnail_url   TEXT,
    metadata_json   JSONB,                         -- métadonnées brutes autorisées
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_videos_platform ON videos(platform);
CREATE INDEX idx_videos_external ON videos(platform, external_id);
CREATE UNIQUE INDEX idx_videos_canonical ON videos(canonical_url);

CREATE TABLE video_sources (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    video_id        UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
    url             TEXT NOT NULL,
    platform        VARCHAR(50) NOT NULL,
    source_type     VARCHAR(50) NOT NULL,          -- original, republication, similar
    title           TEXT,
    author_name     TEXT,
    published_at    TIMESTAMPTZ,
    similarity_score NUMERIC(5,4),
    metadata_json   JSONB,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_video_sources_video ON video_sources(video_id);

-- ============================================================
-- Moteurs d'analyse et versions de modèles
-- ============================================================
CREATE TABLE analysis_engines (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name        VARCHAR(100) NOT NULL UNIQUE,      -- video, audio, voice, provenance, context
    description TEXT,
    is_active   BOOLEAN NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE model_versions (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    engine_id   UUID NOT NULL REFERENCES analysis_engines(id) ON DELETE CASCADE,
    version     VARCHAR(50) NOT NULL,
    provider    VARCHAR(100),
    model_name  VARCHAR(255),
    is_active   BOOLEAN NOT NULL DEFAULT TRUE,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (engine_id, version)
);

-- ============================================================
-- Tâches d'analyse
-- ============================================================
CREATE TABLE analysis_jobs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    video_id        UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
    status          VARCHAR(30) NOT NULL DEFAULT 'queued',
                    -- queued, running, completed, failed, access_limited, cancelled
    priority        INTEGER NOT NULL DEFAULT 0,
    requested_engines JSONB,                       -- liste des moteurs demandés
    error_message   TEXT,
    started_at      TIMESTAMPTZ,
    completed_at    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_analysis_jobs_status ON analysis_jobs(status);
CREATE INDEX idx_analysis_jobs_user ON analysis_jobs(user_id);
CREATE INDEX idx_analysis_jobs_video ON analysis_jobs(video_id);

-- ============================================================
-- Résultats d'analyse
-- ============================================================
CREATE TABLE analysis_results (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id          UUID NOT NULL REFERENCES analysis_jobs(id) ON DELETE CASCADE,
    engine_id       UUID NOT NULL REFERENCES analysis_engines(id) ON DELETE CASCADE,
    model_version_id UUID REFERENCES model_versions(id) ON DELETE SET NULL,
    status          VARCHAR(30) NOT NULL DEFAULT 'completed',
                    -- completed, failed, skipped, not_accessible
    confidence      NUMERIC(5,4),                  -- 0.0000 à 1.0000
    findings        JSONB,                         -- résultats structurés
    method          TEXT,                          -- méthode utilisée
    limitations     TEXT,                          -- limites
    sources         JSONB,                         -- sources disponibles
    error_message   TEXT,
    duration_ms     INTEGER,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_analysis_results_job ON analysis_results(job_id);
CREATE INDEX idx_analysis_results_engine ON analysis_results(engine_id);

-- ============================================================
-- Rapports
-- ============================================================
CREATE TABLE reports (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id          UUID NOT NULL UNIQUE REFERENCES analysis_jobs(id) ON DELETE CASCADE,
    video_id        UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
    summary         TEXT,
    overall_status  VARCHAR(30) NOT NULL,
                    -- completed, partial, access_limited, failed
    report_json     JSONB,                         -- rapport complet structuré
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_reports_video ON reports(video_id);

-- ============================================================
-- Certificats
-- ============================================================
CREATE TABLE certificates (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    report_id       UUID NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
    video_id        UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
    certificate_hash VARCHAR(64) NOT NULL UNIQUE,  -- empreinte SHA-256
    status          VARCHAR(30) NOT NULL DEFAULT 'valid',
                    -- valid, revoked, corrected
    issued_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
    revoked_at      TIMESTAMPTZ,
    revocation_reason TEXT,
    certificate_json JSONB
);

CREATE INDEX idx_certificates_video ON certificates(video_id);
CREATE INDEX idx_certificates_hash ON certificates(certificate_hash);

-- ============================================================
-- Contestations
-- ============================================================
CREATE TABLE disputes (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    report_id       UUID NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    reason          TEXT NOT NULL,
    status          VARCHAR(30) NOT NULL DEFAULT 'open',
                    -- open, under_review, resolved, rejected
    resolution      TEXT,
    resolved_at     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_disputes_report ON disputes(report_id);
CREATE INDEX idx_disputes_status ON disputes(status);

-- ============================================================
-- Journal d'audit
-- ============================================================
CREATE TABLE audit_logs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    action          VARCHAR(100) NOT NULL,
    entity_type     VARCHAR(50),
    entity_id       UUID,
    details         JSONB,
    ip_address      VARCHAR(45),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at);

-- ============================================================
-- Métriques d'usage
-- ============================================================
CREATE TABLE usage_metrics (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    metric_type     VARCHAR(50) NOT NULL,          -- analysis, token, cost, latency
    value           NUMERIC(20,4) NOT NULL,
    metadata_json   JSONB,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_usage_metrics_user ON usage_metrics(user_id);
CREATE INDEX idx_usage_metrics_type ON usage_metrics(metric_type);
CREATE INDEX idx_usage_metrics_created ON usage_metrics(created_at);

-- ============================================================
-- Paramètres système
-- ============================================================
CREATE TABLE system_settings (
    setting_key     VARCHAR(100) PRIMARY KEY,
    setting_value   JSONB NOT NULL,
    description     TEXT,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- Données initiales
-- ============================================================
INSERT INTO roles (name, description) VALUES
    ('admin', 'Administrateur'),
    ('user', 'Utilisateur standard');

INSERT INTO permissions (name) VALUES
    ('analysis:create'),
    ('analysis:read'),
    ('analysis:read:own'),
    ('report:read'),
    ('certificate:generate'),
    ('dispute:create'),
    ('admin:manage_users'),
    ('admin:manage_engines'),
    ('admin:view_metrics');

INSERT INTO analysis_engines (name, description) VALUES
    ('video', 'Analyse des images, anomalies, transitions, indices de génération'),
    ('audio', 'Analyse spectrale, anomalies acoustiques, indices de synthèse'),
    ('voice', 'Indices de voix synthétique, anomalies de prosodie'),
    ('provenance', 'Recherche de sources, comparaison de versions, similarités'),
    ('context', 'Analyse des descriptions, dates, incohérences');