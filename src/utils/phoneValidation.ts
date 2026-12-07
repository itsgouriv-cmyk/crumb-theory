import type { KeyboardEvent } from 'react';

export const INDIAN_MOBILE_LENGTH = 10;

/**
 * Strips any character outside ASCII digits 0-9 and caps length at 10 digits.
 */
export function sanitizeIndianMobileInput(value: string): string {
  return value.replace(/[^0-9]/g, '').slice(0, INDIAN_MOBILE_LENGTH);
}

/**
 * Blocks non-digit printable keys and prevents exceeding 10 digits on keydown,
 * while preserving navigation, deletion, and clipboard shortcuts.
 */
export function handleIndianMobileKeyDown(
  e: KeyboardEvent<HTMLInputElement>,
  currentValue: string,
): void {
  if (e.ctrlKey || e.metaKey || e.altKey) {
    return;
  }

  const allowedControlKeys = [
    'Backspace',
    'Delete',
    'Tab',
    'Enter',
    'Escape',
    'ArrowLeft',
    'ArrowRight',
    'ArrowUp',
    'ArrowDown',
    'Home',
    'End',
  ];

  if (allowedControlKeys.includes(e.key)) {
    return;
  }

  if (!/^[0-9]$/.test(e.key)) {
    e.preventDefault();
    return;
  }

  const target = e.currentTarget;
  const selectionLength =
    (target.selectionEnd ?? 0) - (target.selectionStart ?? 0);
  if (currentValue.length >= INDIAN_MOBILE_LENGTH && selectionLength === 0) {
    e.preventDefault();
  }
}

/**
 * Validates that the phone number contains exactly 10 digits (0-9).
 * Returns null if valid, or a clear validation message otherwise.
 */
export function validateIndianMobile(phone: string): string | null {
  if (!phone) {
    return 'Please enter a 10-digit Indian mobile number.';
  }
  if (!/^[0-9]+$/.test(phone)) {
    return 'Mobile number may contain digits (0–9) only.';
  }
  if (phone.length < INDIAN_MOBILE_LENGTH) {
    return `Mobile number is incomplete (${phone.length}/10 digits). Please enter all 10 digits.`;
  }
  if (phone.length > INDIAN_MOBILE_LENGTH) {
    return 'Mobile number cannot exceed 10 digits.';
  }
  return null;
}
