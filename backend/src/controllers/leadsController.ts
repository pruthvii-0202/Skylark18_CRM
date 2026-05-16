import { Request, Response } from 'express';
import { z } from 'zod';
import { importLeadsService } from '../services/leadsService';

const importLeadsSchema = z.object({
  file: z.instanceof(File).refine(file => file.size > 0, {
    message: 'File is required and must be in Excel/CSV format.'
  })
});

export const importLeads = async (req: Request, res: Response) => {
  try {
    const result = importLeadsSchema.parse(req.file);
    const { tenant_id, agent_id } = req.user;
    const importedLeadsCount = await importLeadsService(result.file, tenant_id, agent_id);
    return res.status(200).json({ success: true, message: 'Leads imported successfully.', imported_leads_count: importedLeadsCount });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error(error);
    return res.status(500).json({ error: 'Failed to import leads.' });
  }
};