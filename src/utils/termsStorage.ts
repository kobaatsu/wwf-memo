import { TERMS_AGREED_STORAGE_KEY } from '../constants/booth';

export function loadTermsAgreed(): boolean {
  return localStorage.getItem(TERMS_AGREED_STORAGE_KEY) === 'true';
}

export function saveTermsAgreed(): void {
  localStorage.setItem(TERMS_AGREED_STORAGE_KEY, 'true');
}
