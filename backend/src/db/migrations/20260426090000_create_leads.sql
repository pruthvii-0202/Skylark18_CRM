CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT,
    agent_id UUID NULL REFERENCES agents(id) ON DELETE SET NULL,
    full_name VARCHAR(100) NOT NULL,
    phone_e164 VARCHAR(16) NULL,
    email VARCHAR(255) NULL,
    whatsapp_opt_in BOOLEAN NOT NULL DEFAULT false,
    preferred_contact_method VARCHAR(10) NOT NULL DEFAULT 'phone' CHECK (preferred_contact_method IN ('phone','email','whatsapp')),
    source VARCHAR(20) NOT NULL DEFAULT 'manual' CHECK (source IN ('manual','excel_dump','meta_ads','google_ads')),
    notes TEXT NULL,
    stage VARCHAR(30) NOT NULL DEFAULT 'new',
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (phone_e164 IS NOT NULL OR email IS NOT NULL)
);

CREATE UNIQUE INDEX uq_leads_tenant_phone ON leads (tenant_id, phone_e164) WHERE phone_e164 IS NOT NULL;
CREATE UNIQUE INDEX uq_leads_tenant_email_ci ON leads (tenant_id, LOWER(email)) WHERE email IS NOT NULL;
CREATE INDEX idx_leads_tenant_agent ON leads (tenant_id, agent_id);
CREATE INDEX idx_leads_tenant_created_at ON leads (tenant_id, created_at DESC);

CREATE OR REPLACE FUNCTION set_updated_at() RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_leads_updated_at BEFORE UPDATE ON leads FOR EACH ROW EXECUTE FUNCTION set_updated_at();
