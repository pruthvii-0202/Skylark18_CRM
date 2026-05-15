CREATE TABLE agent_lead_assignments (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    agent_id uuid NOT NULL REFERENCES agents(id) ON DELETE CASCADE,
    lead_id uuid NOT NULL UNIQUE,
    assigned_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    tenant_id uuid NOT NULL,
    created_at timestamptz DEFAULT now(),
    CONSTRAINT unique_agent_lead UNIQUE (agent_id, lead_id),
    INDEX idx_agent_id (agent_id),
    INDEX idx_lead_id (lead_id)
);

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$(
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_timestamp
BEFORE UPDATE ON agent_lead_assignments
FOR EACH ROW
EXECUTE PROCEDURE update_updated_at();