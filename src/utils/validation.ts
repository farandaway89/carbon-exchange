// 유효성 검증 유틸리티 함수들

export const validateAmount = (amount: string): { isValid: boolean; error?: string } => {
  if (!amount || amount.trim() === '') {
    return { isValid: false, error: '수량을 입력해주세요.' };
  }

  const numAmount = Number(amount);
  if (isNaN(numAmount)) {
    return { isValid: false, error: '유효한 숫자를 입력해주세요.' };
  }

  if (numAmount <= 0) {
    return { isValid: false, error: '수량은 0보다 커야 합니다.' };
  }

  if (numAmount < 0.01) {
    return { isValid: false, error: '최소 주문량은 0.01 tCO2eq입니다.' };
  }

  if (numAmount > 10000) {
    return { isValid: false, error: '최대 주문량은 10,000 tCO2eq입니다.' };
  }

  return { isValid: true };
};

export const validateWalletAddress = (address: string): boolean => {
  // 이더리움 주소 형식 검증 (0x로 시작하는 40자리 16진수)
  const ethAddressRegex = /^0x[a-fA-F0-9]{40}$/;
  return ethAddressRegex.test(address);
};

export const sanitizeInput = (input: string): string => {
  return input.replace(/[<>]/g, '').trim();
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('ko-KR').format(num);
};

export const formatAddress = (address: string): string => {
  if (!validateWalletAddress(address)) {
    return address;
  }
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};