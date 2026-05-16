import { db } from '../db';
import { Lead } from '../types';

export const createLead = async (leadData: Lead) => {
  const result = await db.leads.insert(leadData);
  return result;
};