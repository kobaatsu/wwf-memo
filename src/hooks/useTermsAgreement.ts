import { useCallback, useState } from 'react';
import { loadTermsAgreed, saveTermsAgreed } from '../utils/termsStorage';

export interface UseTermsAgreementResult {
  isAgreed: boolean;
  agree: () => void;
}

export function useTermsAgreement(): UseTermsAgreementResult {
  const [isAgreed, setIsAgreed] = useState<boolean>(() => loadTermsAgreed());

  const agree = useCallback(() => {
    saveTermsAgreed();
    setIsAgreed(true);
  }, []);

  return { isAgreed, agree };
}
