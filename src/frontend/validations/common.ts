export function isRequired(value: unknown): boolean {
  return value !== undefined && value !== null && String(value).trim().length > 0;
}

export function isValidPhone(phone: string): boolean {
  return /^\+?[0-9\s-]{8,15}$/.test(phone.trim());
}
