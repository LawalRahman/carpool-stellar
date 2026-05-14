import { Network, TransactionBuilder, Horizon } from 'stellar-sdk';
import { isConnected, getPublicKey, signTransaction } from '@stellar/freighter-api';

const STELLAR_NETWORK = process.env.NEXT_PUBLIC_STELLAR_NETWORK || 'TESTNET';
const HORIZON_URL = process.env.NEXT_PUBLIC_HORIZON_URL || 'https://horizon-testnet.stellar.org';

export const server = new Horizon.Server(HORIZON_URL);

export async function checkWalletConnection() {
  if (await isConnected()) {
    const publicKey = await getPublicKey();
    return publicKey;
  }
  return null;
}

export async function getAccountInfo(publicKey: string) {
  try {
    const account = await server.loadAccount(publicKey);
    return account;
  } catch (e) {
    console.error('Error loading account:', e);
    return null;
  }
}

export async function submitTransaction(xdr: string) {
  try {
    const signedXdr = await signTransaction(xdr, {
      network: STELLAR_NETWORK as any,
    });
    const response = await server.submitTransaction(signedXdr);
    return response;
  } catch (e) {
    console.error('Transaction failed:', e);
    throw e;
  }
}
