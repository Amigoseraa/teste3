/**
 * Gerador de senhas temporárias e helpers de senha
 */

import { getSecureRandomString } from "./securityHelpers";

/**
 * Gera uma senha temporária forte e imprevisível, garantindo pelo menos
 * uma letra maiúscula, uma minúscula, um número e um caractere especial.
 */
export const generateTemporaryPassword = () => {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghijkmnpqrstuvwxyz';
  const digits = '23456789';
  const special = '!@#$%&*?';
  const all = upper + lower + digits + special;

  const required = [
    getSecureRandomString(1, upper),
    getSecureRandomString(1, lower),
    getSecureRandomString(1, digits),
    getSecureRandomString(1, special),
  ];
  const rest = getSecureRandomString(12, all).split('');
  const chars = [...required, ...rest];

  // Embaralha de forma segura (Fisher–Yates) para não fixar a posição dos obrigatórios
  const randomIndexes = getSecureRandomString(chars.length, '0123456789');
  for (let i = chars.length - 1; i > 0; i--) {
    const j = Number(randomIndexes[i]) % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
};

export const generateResetToken = () => getSecureRandomString(48);

export const isPasswordExpired = (createdAt, expiryHours = 72) => {
  const now = new Date();
  const created = new Date(createdAt);
  const diffHours = (now - created) / (1000 * 60 * 60);
  return diffHours > expiryHours;
};