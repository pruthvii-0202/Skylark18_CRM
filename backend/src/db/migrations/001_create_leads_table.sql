CREATE TABLE leads (
  id UUID PRIMARY KEY NOT NULL,
  tenant_id UUID NOT NULL,
  agent_id UUID NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone_number VARCHAR(20) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE CASCADE
);

CREATE INDEX idx_leads_tenant_agent ON leads(tenant_id, agent_id);

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $${
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_leads_updated_at BEFORE UPDATE ON leads
FOR EACH ROW EXECUTE PROCEDURE update_updated_at();