/**
 * Download data as a JSON file
 */
export const downloadJsonFile = (data: string, filename: string): void => {
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Create a filename with date suffix
 */
export const createDateFilename = (
  prefix: string,
  extension: string = 'json'
): string => {
  const date = new Date().toISOString().split('T')[0];
  return `${prefix}-${date}.${extension}`;
};
