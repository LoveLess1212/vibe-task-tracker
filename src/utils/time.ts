/**
 * Parse time input in various formats and return hours and minutes
 * @param input - Time input as string (e.g., "2", "2.5", "2:30")
 * @returns Object with hours and minutes, or null if invalid
 */
export const parseTimeInput = (
  input: string
): { hours: number; minutes: number } | null => {
  if (!input.trim()) {
    return { hours: 0, minutes: 0 };
  }

  // Format: hh:mm
  if (input.includes(':')) {
    const parts = input.split(':');
    const h = parseInt(parts[0]) || 0;
    const m = parseInt(parts[1]) || 0;
    return { hours: h, minutes: m };
  }

  // Format: integer or float (e.g., 2 or 2.5 = 2h 30m)
  const numValue = parseFloat(input);
  if (!isNaN(numValue)) {
    const h = Math.floor(numValue);
    const m = Math.round((numValue - h) * 60);
    return { hours: h, minutes: m };
  }

  return null;
};

/**
 * Convert decimal hours to hh:mm format
 * @param hours - Hours as decimal number
 * @returns Time string in hh:mm format
 */
export const formatHoursToTime = (hours: number): string => {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
};
