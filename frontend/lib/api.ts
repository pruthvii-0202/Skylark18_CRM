const API_BASE = '/api/v1';

export const createLead = async (leadData) => {
  const response = await fetch(`${API_BASE}/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(leadData),
    credentials: 'include'
  });

  if (!response.ok) {
    throw new Error('Failed to create lead');
  }
  return response.json();
};