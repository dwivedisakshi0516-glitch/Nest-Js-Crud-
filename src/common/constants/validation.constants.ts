import { parsePhoneNumberFromString } from 'libphonenumber-js';

export const PHONE_E164_REGEX = /^\+[1-9]\d{7,14}$/;

export const STRONG_PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,72}$/;

export const USER_SORT_FIELDS = [
  'id',
  'firstName',
  'lastName',
  'email',
  'phone',
  'alternatePhone',
  'addressCity',
  'addressState',
  'addressCountry',
  'isActive',
  'createdAt',
  'updatedAt',
] as const;

export function normalizeEmail(value: unknown): unknown {
  if (typeof value !== 'string') {
    return value;
  }

  return value.trim().toLowerCase();
}

export function normalizePhoneInput(value: unknown): unknown {
  if (typeof value !== 'string') {
    return value;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return undefined;
  }

  const parsed = parsePhoneNumberFromString(trimmed);
  if (parsed?.isValid()) {
    return parsed.number;
  }

  if (!/^[+\d\s()-]+$/.test(trimmed)) {
    return trimmed;
  }

  return trimmed.replace(/[\s()-]/g, '');
}

export function normalizeSearchInput(value: unknown): unknown {
  if (typeof value !== 'string') {
    return value;
  }

  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}
