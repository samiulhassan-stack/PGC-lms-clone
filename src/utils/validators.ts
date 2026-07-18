/**
 * Utility functions for form validation
 */

/**
 * Validate email address
 */
export const validateEmail = (email: string): { isValid: boolean; error?: string } => {
  if (!email) {
    return { isValid: false, error: 'Email is required' };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Invalid email format' };
  }
  
  return { isValid: true };
};

/**
 * Validate password
 */
export const validatePassword = (password: string): { isValid: boolean; error?: string } => {
  if (!password) {
    return { isValid: false, error: 'Password is required' };
  }
  
  if (password.length < 6) {
    return { isValid: false, error: 'Password must be at least 6 characters' };
  }
  
  return { isValid: true };
};

/**
 * Validate phone number
 */
export const validatePhone = (phone: string): { isValid: boolean; error?: string } => {
  if (!phone) {
    return { isValid: false, error: 'Phone number is required' };
  }
  
  const phoneRegex = /^(\+92|0)?3[0-9]{9}$/;
  const cleaned = phone.replace(/\s|-/g, '');
  
  if (!phoneRegex.test(cleaned)) {
    return { isValid: false, error: 'Invalid Pakistani phone number' };
  }
  
  return { isValid: true };
};

/**
 * Validate roll number
 */
export const validateRollNumber = (rollNumber: string): { isValid: boolean; error?: string } => {
  if (!rollNumber) {
    return { isValid: false, error: 'Roll number is required' };
  }
  
  if (rollNumber.length < 5) {
    return { isValid: false, error: 'Invalid roll number' };
  }
  
  return { isValid: true };
};

/**
 * Validate required field
 */
export const validateRequired = (value: string, fieldName: string): { isValid: boolean; error?: string } => {
  if (!value || value.trim() === '') {
    return { isValid: false, error: `${fieldName} is required` };
  }
  
  return { isValid: true };
};

/**
 * Validate CNIC
 */
export const validateCNIC = (cnic: string): { isValid: boolean; error?: string } => {
  if (!cnic) {
    return { isValid: false, error: 'CNIC is required' };
  }
  
  const cnicRegex = /^[0-9]{5}-[0-9]{7}-[0-9]$/;
  
  if (!cnicRegex.test(cnic)) {
    return { isValid: false, error: 'Invalid CNIC format (e.g., 12345-1234567-1)' };
  }
  
  return { isValid: true };
};