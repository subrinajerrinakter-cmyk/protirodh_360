// Client-side authenticated encryption (AES-GCM via Web Crypto API)
// Blueprint Module 10: Fictional-only prototype demonstration.
// Uses PBKDF2 with 100,000 iterations of SHA-256, unique 16-byte random salt, and 12-byte IV.
// Never persists plaintext; zero telemetry. Compatible with both Browser and Node/Vitest.

import { FictionalVaultRecord, EncryptedVaultPayload } from '../types';

export const SAMPLE_FICTIONAL_RECORDS: FictionalVaultRecord[] = [
  {
    id: 'fict_rec_1',
    title: 'Threatening Message Screenshot Record (Fictional Sample)',
    category: 'image_based_threat',
    date: '2026-11-25 21:40',
    directText: 'ছবি সোশ্যাল মিডিয়ায় দিব যদি এখনই পাসওয়ার্ড না দেস।',
    metadata: {
      platform: 'Messenger',
      senderPseudonym: 'Account_User_Alpha',
      hasRedaction: true,
    },
  },
  {
    id: 'fict_rec_2',
    title: 'Repeated Unwanted Location Tracking (Fictional Sample)',
    category: 'unwanted_surveillance',
    date: '2026-11-26 14:15',
    directText: 'Send your live location right now. Kar sathe kotha bolcho video call e dekhao.',
    metadata: {
      platform: 'WhatsApp',
      senderPseudonym: 'Account_User_Beta',
      hasRedaction: false,
    },
  },
];

function getSubtleCrypto(): Crypto {
  if (typeof globalThis !== 'undefined' && globalThis.crypto && globalThis.crypto.subtle) {
    return globalThis.crypto as Crypto;
  }
  if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
    return window.crypto;
  }
  throw new Error('Web Crypto API is not supported in this environment.');
}

// Helper: array buffer to hex string
function bufToHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// Helper: hex string to Uint8Array
function hexToBuf(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substring(i, i + 2), 16);
  }
  return bytes;
}

// Key Derivation from user passphrase using PBKDF2
async function deriveKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const cryptoEngine = getSubtleCrypto();
  const enc = new TextEncoder();
  const passKey = await cryptoEngine.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  return cryptoEngine.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt.buffer as ArrayBuffer,
      iterations: 100000,
      hash: 'SHA-256',
    },
    passKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

// Encrypt vault records into EncryptedVaultPayload
export async function encryptVaultRecords(
  records: FictionalVaultRecord[],
  passphrase: string
): Promise<EncryptedVaultPayload> {
  if (!passphrase || passphrase.length < 6) {
    throw new Error('Passphrase must be at least 6 characters long.');
  }

  const cryptoEngine = getSubtleCrypto();
  const salt = cryptoEngine.getRandomValues(new Uint8Array(16));
  const iv = cryptoEngine.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt);

  const enc = new TextEncoder();
  const plaintext = JSON.stringify(records);

  const ciphertext = await cryptoEngine.subtle.encrypt(
    {
      name: 'AES-GCM',
      iv: iv.buffer as ArrayBuffer,
    },
    key,
    enc.encode(plaintext)
  );

  return {
    saltHex: bufToHex(salt.buffer),
    ivHex: bufToHex(iv.buffer),
    ciphertextHex: bufToHex(ciphertext),
    recordsCount: records.length,
    encryptedAt: new Date().toISOString(),
  };
}

// Decrypt vault records from EncryptedVaultPayload
export async function decryptVaultRecords(
  payload: EncryptedVaultPayload,
  passphrase: string
): Promise<FictionalVaultRecord[]> {
  try {
    const cryptoEngine = getSubtleCrypto();
    const salt = hexToBuf(payload.saltHex);
    const iv = hexToBuf(payload.ivHex);
    const ciphertext = hexToBuf(payload.ciphertextHex);

    const key = await deriveKey(passphrase, salt);

    const decrypted = await cryptoEngine.subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: iv.buffer as ArrayBuffer,
      },
      key,
      ciphertext.buffer as ArrayBuffer
    );

    const dec = new TextDecoder();
    return JSON.parse(dec.decode(decrypted)) as FictionalVaultRecord[];
  } catch (err) {
    throw new Error('Incorrect passphrase or corrupted payload.');
  }
}
