import { Request, Response } from 'express';
import { importLeadBatch, fetchImports, fetchImportById, fetchImportRows } from '../services/importsService';
import { z } from 'zod';

const importSchema = z.object({
  file: z.instanceof(File).refine((file) => file.size <= 5 * 1024 * 1024, {
    message: 'File exceeds 5 MB limit.'
  }), 'File is required'),
  default_source: z.string().max(50).optional(),
  default_tags: z.string().max(200).optional()
});

export const importLeads = async (req: Request, res: Response) => {
  try {
    const parsed = await importSchema.parseAsync(req.body);
    const batch = await importLeadBatch(parsed, req);
    res.status(202).json({ batch_id: batch.id, status: batch.status });
  } catch (error) {
    // Handle errors with detailed logging
    res.status(error.status || 500).json({ error: error.code || "internal_error", message: error.message });
  }
};

export const getImports = async (req: Request, res: Response) => {
  const imports = await fetchImports(req);
  res.json(imports);
};

export const getImportById = async (req: Request, res: Response) => {
  const importBatch = await fetchImportById(req.params.id, req);
  res.json(importBatch);
};

export const getImportRows = async (req: Request, res: Response) => {
  const rows = await fetchImportRows(req.params.id, req);
  res.json(rows);
};