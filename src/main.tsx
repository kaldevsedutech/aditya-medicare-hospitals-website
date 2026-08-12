import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Global error handler to catch and suppress third-party browser extension errors (e.g. MetaMask/Web3 wallet injection)
const isMetaMaskOrExtensionError = (err: unknown): boolean => {
  if (!err) return false;
  try {
    const checkString = (s: unknown): boolean => {
      if (typeof s !== 'string') return false;
      const lower = s.toLowerCase();
      return (
        lower.includes('metamask') ||
        lower.includes('ethereum') ||
        lower.includes('user rejected') ||
        lower.includes('failed to connect') ||
        lower.includes('web3') ||
        lower.includes('rpc error') ||
        lower.includes('provider') ||
        lower.includes('eip-1193') ||
        lower.includes('coinbase') ||
        lower.includes('phantom') ||
        lower.includes('wallet')
      );
    };

    if (checkString(err)) return true;

    if (typeof err === 'object' && err !== null) {
      const e = err as Record<string, unknown>;
      if (
        checkString(e.message) ||
        checkString(e.stack) ||
        checkString(e.name) ||
        checkString(e.reason) ||
        checkString(e.details) ||
        checkString(e.info)
      ) {
        return true;
      }
      try {
        const json = JSON.stringify(err, Object.getOwnPropertyNames(err));
        if (checkString(json)) return true;
      } catch {
        // ignore circular json error
      }
    }
  } catch {
    // fallback
  }
  return false;
};

window.addEventListener(
  'unhandledrejection',
  (event) => {
    if (isMetaMaskOrExtensionError(event.reason)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
    }
  },
  true,
);

window.addEventListener(
  'error',
  (event) => {
    if (isMetaMaskOrExtensionError(event.error) || isMetaMaskOrExtensionError(event.message)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      return true;
    }
  },
  true,
);

window.onerror = (message, _source, _lineno, _colno, error) => {
  if (isMetaMaskOrExtensionError(message) || isMetaMaskOrExtensionError(error)) {
    return true;
  }
};

// Override console.error and console.warn to filter out injected wallet connection rejections
const originalConsoleError = console.error;
console.error = (...args: unknown[]) => {
  if (args.some((arg) => isMetaMaskOrExtensionError(arg))) {
    return;
  }
  originalConsoleError.apply(console, args);
};

const originalConsoleWarn = console.warn;
console.warn = (...args: unknown[]) => {
  if (args.some((arg) => isMetaMaskOrExtensionError(arg))) {
    return;
  }
  originalConsoleWarn.apply(console, args);
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

