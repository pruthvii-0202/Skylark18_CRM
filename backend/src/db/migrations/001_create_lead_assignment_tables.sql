CREATE TABLE lead_assignment_settings (
  tenant_id uuid PRIMARY KEY NOT NULL,
  mode text NOT NULL CHECK (mode IN ('round_robin','performance_based')),
  fallback_mode text NOT NULL CHECK (fallback_mode IN ('round_robin','performance_based')),
  min_performance_score numeric(5,2) NOT NULL DEFAULT 0,
  cooldown_minutes integer NOT NULL DEFAULT 0,
  is_enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX lead_assignment_settings_tenant_idx ON lead_assignment_settings (tenant_id);

CREATE TABLE lead_assignment_rotation (
  id uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  agent_id uuid NOT NULL,
  position integer NOT NULL DEFAULT 0,
  last_assigned_at timestamptz NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, agent_id),
  FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
  FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE CASCADE
);

CREATE INDEX lead_assignment_rotation_tenant_active_last_idx ON lead_assignment_rotation (tenant_id, is_active, last_assigned_at);
CREATE INDEX lead_assignment_rotation_tenant_position_idx ON lead_assignment_rotation (tenant_id, position);

CREATE TABLE lead_assignment_metrics (
  id uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  agent_id uuid NOT NULL,
  performance_score numeric(5,2) NOT NULL DEFAULT 0,
  conversion_rate_30d numeric(5,2) NOT NULL DEFAULT 0,
  last_updated_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (tenant_id, agent_id),
  FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE CASCADE
);

CREATE INDEX lead_assignment_metrics_perf_idx ON lead_assignment_metrics (tenant_id, performance_score DESC);

CREATE TABLE lead_assignments (
  id uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL,
  lead_id uuid NOT NULL,
  agent_id uuid NOT NULL,
  assigned_at timestamptz NOT NULL DEFAULT now(),
  released_at timestamptz NULL,
  assigned_by text NOT NULL DEFAULT 'system',
  assignment_strategy text NOT NULL CHECK (assignment_strategy IN ('round_robin','performance_based')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (lead_id) WHERE released_at IS NULL,
  FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE,
  FOREIGN KEY (agent_id) REFERENCES agents(id) ON DELETE RESTRICT
);

CREATE INDEX lead_assignments_active_agent_idx ON lead_assignments (tenant_id, agent_id) WHERE released_at IS NULL;
CREATE INDEX lead_assignments_active_lead_idx ON lead_assignments (tenant_id, lead_id) WHERE released_at IS NULL;
CREATE INDEX lead_assignments_tenant_idx ON lead_assignments (tenant_id);

CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_set_updated_at_settings BEFORE UPDATE ON lead_assignment_settings FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_set_updated_at_rotation BEFORE UPDATE ON lead_assignment_rotation FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_set_updated_at_metrics BEFORE UPDATE ON lead_assignment_metrics FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_set_updated_at_assignments BEFORE UPDATE ON lead_assignments FOR EACH ROW EXECUTE FUNCTION set_updated_at();