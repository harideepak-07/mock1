/**
 * Pure, testable form validation helpers for RescuePlay.
 */

export const MIN_PASSWORD_LENGTH = 6;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validate a required name field.
 * @param {string} name
 * @returns {string} Error message or empty string when valid.
 */
export function validateName(name) {
  const trimmed = typeof name === 'string' ? name.trim() : '';
  if (!trimmed) {
    return 'Name is required.';
  }
  return '';
}

/**
 * Validate an email address format.
 * @param {string} email
 * @returns {string} Error message or empty string when valid.
 */
export function validateEmail(email) {
  const trimmed = typeof email === 'string' ? email.trim() : '';
  if (!trimmed) {
    return 'Email is required.';
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

/**
 * Validate password minimum length.
 * @param {string} password
 * @param {number} [minLength=MIN_PASSWORD_LENGTH]
 * @returns {string} Error message or empty string when valid.
 */
export function validatePassword(password, minLength = MIN_PASSWORD_LENGTH) {
  const value = typeof password === 'string' ? password : '';
  if (!value) {
    return 'Password is required.';
  }
  if (value.length < minLength) {
    return `Password must be at least ${minLength} characters.`;
  }
  return '';
}

/**
 * Validate that confirmPassword matches password.
 * @param {string} password
 * @param {string} confirmPassword
 * @returns {string} Error message or empty string when valid.
 */
export function validateConfirmPassword(password, confirmPassword) {
  const confirm = typeof confirmPassword === 'string' ? confirmPassword : '';
  if (!confirm) {
    return 'Please confirm your password.';
  }
  if (password !== confirm) {
    return 'Passwords do not match.';
  }
  return '';
}

/**
 * Validate the Login form fields.
 * @param {{ email: string, password: string }} values
 * @returns {{ email: string, password: string }}
 */
export function validateLoginForm({ email, password }) {
  return {
    email: validateEmail(email),
    password: validatePassword(password),
  };
}

/**
 * Validate the Register form fields.
 * @param {{ name: string, email: string, password: string, confirmPassword: string }} values
 * @returns {{ name: string, email: string, password: string, confirmPassword: string }}
 */
export function validateRegisterForm({ name, email, password, confirmPassword }) {
  return {
    name: validateName(name),
    email: validateEmail(email),
    password: validatePassword(password),
    confirmPassword: validateConfirmPassword(password, confirmPassword),
  };
}

/**
 * Returns true when every error value in the errors map is empty.
 * @param {Record<string, string>} errors
 * @returns {boolean}
 */
export function isFormValid(errors) {
  return Object.values(errors).every((message) => !message);
}
