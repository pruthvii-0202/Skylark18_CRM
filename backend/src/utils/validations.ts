export const validateImport = async (file: File) => {
  const allowedExtensions = /\.(csv|xlsx)$/;
  if (!allowedExtensions.exec(file)) {
    return { error: 'Invalid file format. Please upload an Excel or CSV file.' };
  }
  // Validate that the file has less than 50 leads
  // Check that required fields are present
  return { error: null };
};