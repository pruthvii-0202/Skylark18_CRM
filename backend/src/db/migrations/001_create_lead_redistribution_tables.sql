CREATE TABLE lead_redistribution_settings (
  id BIGSERIAL PRIMARY KEY,
  tenant_id UUID NOT NULL UNIQUE REFERENCES tenants(id) ON DELETE CASCADE,
  inactivity_days INTEGER NOT NULL DEFAULT 14,
  process_limit INTEGER NOT NULL DEFAULT 200,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX ux_lead_redistribution_settings_tenant_id ON lead_redistribution_settings(tenant_id);

CREATE TABLE lead_redistribution_runs (
  id BIGSERIAL PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  triggered_by_admin_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  status TEXT NOT NULL CHECK (status IN ('pending','running','succeeded','failed')),
  leads_evaluated INTEGER NOT NULL DEFAULT 0,
  leads_unassigned INTEGER NOT NULL DEFAULT 0,
  error_message TEXT,
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  ended_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_lead_redistribution_runs_tenant_id_created_at ON lead_redistribution_runs(tenant_id, created_at DESC);

CREATE TABLE lead_redistribution_log (
  id BIGSERIAL PRIMARY KEY,
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  run_id BIGINT NOT NULL REFERENCES lead_redistribution_runs(id) ON DELETE CASCADE,
  lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  from_agent_id UUID NOT NULL REFERENCES users(id) ON DELETE SET NULL,
  to_agent_id UUID REFERENCES users(id) ON DELETE SET NULL,
  reason TEXT NOT NULL DEFAULT 'inactive_timeout',
  processed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_lead_redistribution_log_tenant_id_processed_at ON lead_redistribution_log(tenant_id, processed_at DESC);
CREATE INDEX idx_lead_redistribution_log_lead_id ON lead_redistribution_log(lead_id);

CREATE OR REPLACE FUNCTION update_updated_at() RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_lead_redistribution_settings_updated_at BEFORE UPDATE ON lead_redistribution_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_lead_redistribution_runs_updated_at BEFORE UPDATE ON lead_redistribution_runs FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_lead_redistribution_log_updated_at BEFORE UPDATE ON lead_redistribution_log FOR EACH ROW EXECUTE FUNCTION update_updated_at();