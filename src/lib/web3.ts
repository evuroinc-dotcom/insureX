'use client';

import { CoinbaseWalletSDK } from '@coinbase/wallet-sdk';

/**
 * EVURO INC - Web3 Configuration
 * Initializes the Coinbase Wallet SDK pointing to the insurechimepets.com gateway.
 * Safe for SSR.
 */

const APP_NAME = 'InsureChimePets';
const APP_LOGO_URL = 'https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/edited-1779623505726.png?alt=media&token=a4740c5a-e3c5-4722-8dd7-ff917854e4c9';
const RPC_URL = 'https://gateway.insurechimepets.com';

let sdkInstance: CoinbaseWalletSDK | null = null;

export const getCoinbaseWalletSDK = () => {
  if (typeof window === 'undefined') return null;
  if (!sdkInstance) {
    try {
      sdkInstance = new CoinbaseWalletSDK({
        appName: APP_NAME,
        appLogoUrl: APP_LOGO_URL,
        darkMode: false,
      });
    } catch (error) {
      console.error('Failed to initialize Coinbase Wallet SDK:', error);
      return null;
    }
  }
  return sdkInstance;
};

export const getWeb3Provider = () => {
  if (typeof window === 'undefined') return null;
  const sdk = getCoinbaseWalletSDK();
  if (!sdk) return null;
  return sdk.makeWeb3Provider({
    rpc: RPC_URL,
  });
};
