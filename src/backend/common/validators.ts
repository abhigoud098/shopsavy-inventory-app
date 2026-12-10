export interface CountryOption {
  code: string;
  iso: string;
  name: string;
  minDigits: number;
  maxDigits: number;
}

export const COUNTRY_CODES: CountryOption[] = [
  { code: "+91", iso: "IN", name: "India", minDigits: 10, maxDigits: 10 },
  { code: "+1", iso: "US", name: "United States / Canada", minDigits: 10, maxDigits: 10 },
  { code: "+44", iso: "GB", name: "United Kingdom", minDigits: 10, maxDigits: 10 },
  { code: "+971", iso: "AE", name: "UAE", minDigits: 9, maxDigits: 9 },
  { code: "+65", iso: "SG", name: "Singapore", minDigits: 8, maxDigits: 8 },
  { code: "+61", iso: "AU", name: "Australia", minDigits: 9, maxDigits: 9 },
  { code: "+49", iso: "DE", name: "Germany", minDigits: 10, maxDigits: 12 },
];

export function validateEmail(email: string): { valid: boolean; value: string; error?: string } {
  const clean = String(email || "").trim().toLowerCase();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!re.test(clean)) {
    return { valid: false, value: clean, error: "Please enter a valid email address." };
  }
  return { valid: true, value: clean };
}

export function validatePhone(
  phone: string,
  countryCode = "+91"
): { valid: boolean; e164: string; localDigits: string; error?: string } {
  const raw = String(phone || "").trim();
  const code = String(countryCode || "+91").trim();

  const country = COUNTRY_CODES.find((c) => c.code === code);
  if (!country) {
    return { valid: false, e164: "", localDigits: "", error: "Unsupported country code." };
  }

  let digits = raw.replace(/\D/g, "");
  const codeDigits = code.replace(/\D/g, "");
  if (digits.startsWith(codeDigits) && digits.length > country.maxDigits) {
    digits = digits.slice(codeDigits.length);
  }

  if (digits.length < country.minDigits || digits.length > country.maxDigits) {
    return {
      valid: false,
      e164: "",
      localDigits: digits,
      error: `Phone number for ${country.name} (${country.code}) must be ${
        country.minDigits === country.maxDigits
          ? `${country.minDigits} digits`
          : `${country.minDigits}-${country.maxDigits} digits`
      }.`,
    };
  }

  if (country.code === "+91" && !/^[6-9]\d{9}$/.test(digits)) {
    return {
      valid: false,
      e164: "",
      localDigits: digits,
      error: "Indian mobile number (+91) must be 10 digits starting with 6, 7, 8, or 9.",
    };
  }

  return {
    valid: true,
    e164: `${country.code}${digits}`,
    localDigits: digits,
  };
}

export function validatePin(pin: string): { valid: boolean; value: string; error?: string } {
  const clean = String(pin || "").trim();
  if (!/^\d{4,6}$/.test(clean)) {
    return { valid: false, value: clean, error: "Admin PIN must be 4 to 6 numeric digits." };
  }
  return { valid: true, value: clean };
}

export function validatePassword(password: string): { valid: boolean; error?: string } {
  const clean = String(password || "");
  if (clean.trim().length < 6) {
    return { valid: false, error: "Password must be at least 6 characters long." };
  }
  return { valid: true };
}

export function validateGstin(gstin?: string): { valid: boolean; value: string | null; error?: string } {
  const clean = String(gstin || "").trim().toUpperCase();
  if (!clean) return { valid: true, value: null };
  const re = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  if (!re.test(clean)) {
    return {
      valid: false,
      value: clean,
      error: "Invalid GSTIN format (expected 15-character format like 23AABCU9603R1ZM).",
    };
  }
  return { valid: true, value: clean };
}
