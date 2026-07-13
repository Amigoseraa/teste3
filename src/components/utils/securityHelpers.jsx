/**
 * Helpers de segurança e LGPD
 */

export const maskCPF = (cpf) => {
  if (!cpf) return '';
  const cleaned = cpf.replace(/\D/g, '');
  if (cleaned.length !== 11) return cpf;
  return `***.***.***-${cleaned.slice(-2)}`;
};

export const maskEmail = (email) => {
  if (!email) return '';
  const [local, domain] = email.split('@');
  if (!domain) return email;
  
  const maskedLocal = local.length > 3
    ? local.slice(0, 2) + '***' + local.slice(-1)
    : '***';
  
  return `${maskedLocal}@${domain}`;
};

export const maskPhone = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length < 8) return phone;
  return `(***) ****-${cleaned.slice(-4)}`;
};

export const validatePasswordStrength = (password) => {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const errors = [];
  
  if (password.length < minLength) {
    errors.push(`Mínimo de ${minLength} caracteres`);
  }
  if (!hasUpperCase) {
    errors.push('Pelo menos uma letra maiúscula');
  }
  if (!hasLowerCase) {
    errors.push('Pelo menos uma letra minúscula');
  }
  if (!hasNumbers) {
    errors.push('Pelo menos um número');
  }
  if (!hasSpecialChar) {
    errors.push('Pelo menos um caractere especial');
  }

  return {
    isValid: errors.length === 0,
    errors,
    strength: errors.length === 0 ? 'forte' : errors.length <= 2 ? 'média' : 'fraca'
  };
};

const getCrypto = () => {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== 'function') {
    throw new Error('Secure random generator (crypto.getRandomValues) is not available');
  }
  return cryptoObj;
};

/**
 * Gera uma string aleatória criptograficamente segura, sem viés de módulo,
 * usando o alfabeto informado.
 */
export const getSecureRandomString = (
  length = 32,
  alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
) => {
  const cryptoObj = getCrypto();
  const max = Math.floor(0xffffffff / alphabet.length) * alphabet.length;
  let result = '';
  const buffer = new Uint32Array(1);
  while (result.length < length) {
    cryptoObj.getRandomValues(buffer);
    if (buffer[0] < max) {
      result += alphabet.charAt(buffer[0] % alphabet.length);
    }
  }
  return result;
};

export const generateSecureToken = () => getSecureRandomString(32);

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/[<>]/g, '')
    .slice(0, 1000);
};

export const validateCNPJ = (cnpj) => {
  const cleaned = cnpj.replace(/\D/g, '');
  
  if (cleaned.length !== 14) return false;
  if (/^(\d)\1+$/.test(cleaned)) return false;
  
  let length = cleaned.length - 2;
  let numbers = cleaned.substring(0, length);
  const digits = cleaned.substring(length);
  let sum = 0;
  let pos = length - 7;
  
  for (let i = length; i >= 1; i--) {
    sum += numbers.charAt(length - i) * pos--;
    if (pos < 2) pos = 9;
  }
  
  let result = sum % 11 < 2 ? 0 : 11 - sum % 11;
  if (result != digits.charAt(0)) return false;
  
  length = length + 1;
  numbers = cnpj.substring(0, length);
  sum = 0;
  pos = length - 7;
  
  for (let i = length; i >= 1; i--) {
    sum += numbers.charAt(length - i) * pos--;
    if (pos < 2) pos = 9;
  }
  
  result = sum % 11 < 2 ? 0 : 11 - sum % 11;
  if (result != digits.charAt(1)) return false;
  
  return true;
};

export const validateCPF = (cpf) => {
  const cleaned = cpf.replace(/\D/g, '');
  
  if (cleaned.length !== 11) return false;
  if (/^(\d)\1+$/.test(cleaned)) return false;
  
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleaned.charAt(i)) * (10 - i);
  }
  
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleaned.charAt(9))) return false;
  
  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleaned.charAt(i)) * (11 - i);
  }
  
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleaned.charAt(10))) return false;
  
  return true;
};