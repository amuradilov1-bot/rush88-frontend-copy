import { useCallback } from 'react';

// @TODO: Missing logging method
export const copyToClipboard = async (value: string): Promise<boolean> => {
  if (typeof window === 'undefined') {
    return false;
  }

  // Modern API
  if (navigator?.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // fallback to older method if clipboard API fails (e.g. due to permissions)
    }
  }

  // Fallback for older browsers or if clipboard API is unavailable
  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.setAttribute('readonly', '');

    document.body.appendChild(textarea);

    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    const success = document.execCommand('copy');
    document.body.removeChild(textarea);

    return success;
  } catch {
    return false;
  }
};

export const useCopyToClipboard = () => {
  const copy = useCallback((value: string) => copyToClipboard(value), []);

  return { copyToClipboard: copy };
};
