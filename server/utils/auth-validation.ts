export const EMAIL_REG_EXP = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_REG_EXP =
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[*!@#$%^&()_+\-=]).{8,}$/;

export function validateEmail(email: string): boolean {
  return EMAIL_REG_EXP.test(email.trim().toLowerCase());
}

export function validatePassword(password: string): boolean {
  return PASSWORD_REG_EXP.test(password);
}
