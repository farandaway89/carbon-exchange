// 에러 처리 유틸리티

export class Web3Error extends Error {
  constructor(
    message: string,
    public code?: string,
    public originalError?: unknown
  ) {
    super(message);
    this.name = 'Web3Error';
  }
}

export class ValidationError extends Error {
  constructor(message: string, public field?: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export class NetworkError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'NetworkError';
  }
}

export const handleWeb3Error = (error: unknown): string => {
  if (error instanceof Web3Error) {
    return error.message;
  }

  if (error instanceof Error) {
    // MetaMask 관련 에러 처리
    if (error.message.includes('User rejected')) {
      return '사용자가 거래를 취소했습니다.';
    }

    if (error.message.includes('insufficient funds')) {
      return '잔액이 부족합니다.';
    }

    if (error.message.includes('gas')) {
      return '가스 수수료가 부족합니다.';
    }

    if (error.message.includes('network')) {
      return '네트워크 연결을 확인해주세요.';
    }

    return error.message;
  }

  return '알 수 없는 오류가 발생했습니다.';
};

export const createErrorHandler = (onError: (message: string) => void) => {
  return (error: unknown) => {
    console.error('Error occurred:', error);
    const message = handleWeb3Error(error);
    onError(message);
  };
};