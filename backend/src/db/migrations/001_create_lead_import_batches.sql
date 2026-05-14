CREATE TABLE lead_import_batches (
  id BIGSERIAL PRIMARY KEY,
  tenant_id UUID NOT NULL,
  created_by_agent_id UUID NOT NULL,
  file_name TEXT NOT NULL,
  file_type VARCHAR(16) NOT NULL,
  total_rows INTEGER NOT NULL DEFAULT 0,
  success_count INTEGER NOT NULL DEFAULT 0,
  failed_count INTEGER NOT NULL DEFAULT 0,
  status VARCHAR(16) NOT NULL,
  started_at TIMESTAMPTZ NULL,
  completed_at TIMESTAMPTZ NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_lead_import_batches_tenant_created_at ON lead_import_batches (tenant_id, created_at DESC);
CREATE INDEX idx_lead_import_batches_tenant_status ON lead_import_batches (tenant_id, status);
CREATE INDEX idx_lead_import_batches_tenant_agent ON lead_import_batches (tenant_id, created_by_agent_id);

CREATE TABLE lead_import_rows (
  id BIGSERIAL PRIMARY KEY,
  batch_id BIGINT NOT NULL REFERENCES lead_import_batches(id) ON DELETE CASCADE,
  tenant_id UUID NOT NULL,
  created_by_agent_id UUID NOT NULL,
  row_number INTEGER NOT NULL,
  raw_data JSONB NOT NULL,
  full_name TEXT NULL,
  phone TEXT NULL,
  email TEXT NULL,
  source TEXT NULL,
  tags TEXT[] NULL,
  status VARCHAR(16) NOT NULL,
  error_code VARCHAR(64) NULL,
  error_message TEXT NULL,
  created_lead_id BIGINT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_lead_import_rows_batch ON lead_import_rows (batch_id);
CREATE INDEX idx_lead_import_rows_tenant_batch_status ON lead_import_rows (tenant_id, batch_id, status);
CREATE INDEX idx_lead_import_rows_created_lead_id ON lead_import_rows (created_lead_id);

CREATE OR REPLACE FUNCTION set_updated_at() RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END; $$ LANGUAGE plpgsql;

CREATE TRIGGER trg_lead_import_batches_updated_at BEFORE UPDATE ON lead_import_batches FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_lead_import_rows_updated_at BEFORE UPDATE ON lead_import_rows FOR EACH ROW EXECUTE FUNCTION set_updated_at();