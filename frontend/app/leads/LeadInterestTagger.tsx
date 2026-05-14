import React, { useEffect, useState } from 'react';
import { useToast } from 'shadcn/ui';
import { Button, Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from 'shadcn/ui';
import { Skeleton } from 'shadcn/ui';

const LeadInterestTagger = ({ leadId, initialInterestTag, role }) => {
  const [interestTag, setInterestTag] = useState(initialInterestTag || 'warm');
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const [serverError, setServerError] = useState(null);

  const fetchInterestTag = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/v1/leads/${leadId}/interest_tag`, { credentials: 'include' });
      if (!response.ok) throw new Error('Failed to fetch interest tag.');
      const data = await response.json();
      setInterestTag(data.interest_tag);
    } catch (error) {
      toast({ title: 'Error', description: 'Network timeout. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!initialInterestTag) fetchInterestTag();
  }, [initialInterestTag]);

  const handleSave = async () => {
    setLoading(true);
    setServerError(null);
    const response = await fetch(`/api/v1/leads/${leadId}/interest_tag`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ interest_tag: interestTag }),
    });
    if (!response.ok) {
      const message = await response.json();
      toast({ title: 'Error', description: message.message });
    } else {
      toast({ title: 'Success', description: `Lead tag updated to ${interestTag.charAt(0).toUpperCase() + interestTag.slice(1)}.` });
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-3">
      <label htmlFor="interest-tag">Interest Level</label>
      <Select id="interest-tag" value={interestTag} onValueChange={setInterestTag}>
        <SelectTrigger>
          <SelectValue placeholder="Select interest level" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="hot">Hot — ready to book within 7 days</SelectItem>
          <SelectItem value="warm">Warm — interested, needs nurturing</SelectItem>
          <SelectItem value="cold">Cold — low intent or unresponsive</SelectItem>
        </SelectContent>
      </Select>
      <Button onClick={handleSave} disabled={interestTag === initialInterestTag || loading}>
        {loading ? 'Saving...' : 'Save'}
      </Button>
      <Button onClick={() => setInterestTag(initialInterestTag)} disabled={!initialInterestTag}>Cancel</Button>
      {serverError && <span>{serverError}</span>}
      {loading && <Skeleton />}
    </div>
  );
};

export default LeadInterestTagger;