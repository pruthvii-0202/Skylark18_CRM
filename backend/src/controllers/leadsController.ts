import { Request, Response } from 'express';
import { validateImport } from '../utils/validations';
import { importLeads } from '../services/leadsService';

export const bulkImportLeads = async (req: Request, res: Response) => {
  try {
    const { file } = req.body;
    const validationResult = await validateImport(file);
    if (validationResult.error) {
      return res.status(400).json({ error: validationResult.error });
    }
    const importedLeadsCount = await importLeads(file, req.user.agentId, req.user.tenantId);
    return res.status(200).json({ message: 'Leads uploaded successfully.', imported_leads_count: importedLeadsCount });
  } catch (error) {
    console.error('Error importing leads:', error);
    return res.status(400).json({ error: 'There was an error uploading the leads.' });
  }
};