import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BulkImportLeads from './BulkImportLeads';

test('renders upload form', () => {
  render(<BulkImportLeads />);
  const uploadButton = screen.getByText(/Upload Leads/i);
  expect(uploadButton).toBeInTheDocument();
});

test('shows success message on successful import', async () => {
  // Mock API response
  // Test upload with valid data and ensure success message appears
});

test('shows error message on invalid file', async () => {
  // Mock API response
  // Test upload with invalid file and ensure error message appears
});