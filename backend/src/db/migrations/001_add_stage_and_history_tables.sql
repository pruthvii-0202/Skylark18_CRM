CREATE TYPE lead_stage_enum AS ENUM ('exploration', 'booking', 'closed');

ALTER TABLE leads ADD COLUMN stage lead_stage_enum NOT NULL DEFAULT 'exploration';

CREATE TABLE lead_stage_history (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id uuid NOT NULL,
    lead_id uuid NOT NULL,
    from_stage lead_stage_enum NOT NULL,
    to_stage lead_stage_enum NOT NULL,
    changed_by_role varchar(20) NOT NULL CHECK (changed_by_role IN ('admin','sales_agent')),
    actor_agent_id uuid NULL,
    lead_assigned_agent_id uuid NOT NULL,
    change_note varchar(250) NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE
);

CREATE INDEX idx_leads_tenant_id ON leads (tenant_id);
CREATE INDEX idx_leads_tenant_agent_id ON leads (tenant_id, agent_id);
CREATE INDEX idx_leads_tenant_stage ON leads (tenant_id, stage);
CREATE INDEX idx_lsh_tenant_lead_created_at ON lead_stage_history (tenant_id, lead_id, created_at DESC);
CREATE INDEX idx_lsh_tenant_agent ON lead_stage_history (tenant_id, lead_assigned_agent_id);

CREATE OR REPLACE FUNCTION set_updated_at_timestamp() RETURNS trigger AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_leads_updated_at BEFORE UPDATE ON leads
FOR EACH ROW EXECUTE FUNCTION set_updated_at_timestamp();

CREATE TRIGGER trg_lead_stage_history_updated_at BEFORE UPDATE ON lead_stage_history
FOR EACH ROW EXECUTE FUNCTION set_updated_at_timestamp();