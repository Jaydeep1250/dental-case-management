/**
 * Extracts a human-readable message from an Axios error response.
 * Centralises the repeated (err as ...).response?.data?.message pattern.
 */
export const getApiErrorMessage = (err: unknown, fallback: string): string => {
  if (
    typeof err === 'object' &&
    err !== null &&
    'response' in err
  ) {
    const res = (err as { response?: { data?: { message?: string } } }).response;
    if (res?.data?.message) return res.data.message;
  }
  return fallback;
};
