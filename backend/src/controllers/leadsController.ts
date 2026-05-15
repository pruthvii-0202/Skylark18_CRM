import { Request, Response } from 'express';
import * as z from 'zod';
import { parseCSV, parseExcel } from '../utils/fileParser';
import { importLeadData } from '../services/leadsService';

const importSchema = z.object({
  file: z.instanceof(File).refine(file => file.size > 0, 'Uploaded file is empty.')
});

export const importLeads = async (req: Request, res: Response) => {
  const { file } = req.body;
  try {
    const { error } = importSchema.safeParse({ file });
    if (error) {
      return res.status(400).json({ error: 'Invalid file format. Please upload a CSV or Excel document.' });
    }

    const leads = await parseCSV(file) || await parseExcel(file);
    if (leads.length === 0) {
      return res.status(400).json({ error: 'No valid leads found in the file.' });
    }
    if (leads.length > 50) {
      return res.status(400).json({ error: 'File contains too many leads. Maximum of 50 leads allowed per upload.' });
    }

    const results = await importLeadData(req.user.agentId, leads);
    return res.json({ message: 'Leads imported successfully.', imported_lead_count: results.length });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};