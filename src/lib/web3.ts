
'use client';

import { CoinbaseWalletSDK } from '@coinbase/wallet-sdk';

/**
 * EVURO INC - Web3 Configuration
 * Initializes the Coinbase Wallet SDK pointing to the insurechimepets.com gateway.
 */

const APP_NAME = 'InsureChimePets';
const APP_LOGO_URL = 'https://firebasestorage.googleapis.com/v0/b/studio-9893300227-892de.firebasestorage.app/o/edited-1779623505726.png?alt=media&token=a4740c5a-e3c5-4722-8dd7-ff917854e4c9';
const RPC_URL = 'https://gateway.insurechimepets.com';

export const coinbaseWallet = new CoinbaseWalletSDK({
  appName: APP_NAME,
  appLogoUrl: APP_LOGO_URL,
  darkMode: false,
});

export const getWeb3Provider = () => {
  return coinbaseWallet.makeWeb3Provider({
    rpc: RPC_URL,
  });
};
