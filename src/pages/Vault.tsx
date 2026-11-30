import React, { useState } from 'react';
import {
  Lock,
  Unlock,
  KeyRound,
  ShieldAlert,
  AlertTriangle,
  Trash2,
  Eye,
  CheckCircle2,
  FileKey2,
  Cpu,
} from 'lucide-react';
import { useSession } from '../state/session';
import {
  SAMPLE_FICTIONAL_RECORDS,
  encryptVaultRecords,
  decryptVaultRecords,
} from '../engine/vaultCrypto';
import { FictionalVaultRecord, EncryptedVaultPayload } from '../types';

export const Vault: React.FC = () => {
  const { language } = useSession();
  const isBn = language === 'bn';

  // Vault state
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [passphrase, setPassphrase] = useState('');
  const [records, setRecords] = useState<FictionalVaultRecord[]>(SAMPLE_FICTIONAL_RECORDS);
  const [encryptedPayload, setEncryptedPayload] = useState<EncryptedVaultPayload | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newText, setNewText] = useState('');

  // Lock vault: encrypt records and clear plaintext from state
  const handleLockVault = async () => {
    if (!passphrase || passphrase.length < 6) {
      setErrorMsg(
        isBn
          ? 'এনক্রিপ্ট করার জন্য কমপক্ষে ৬ অক্ষরের পাসফ্রেজ দিন।'
          : 'Please enter a passphrase of at least 6 characters.'
      );
      return;
    }
    try {
      setErrorMsg('');
      const payload = await encryptVaultRecords(records, passphrase);
      setEncryptedPayload(payload);
      setRecords([]); // Wipe plaintext from state
      setIsUnlocked(false);
      setSuccessMsg(
        isBn
          ? 'ভল্ট সফলভাবে AES-GCM এনক্রিপ্ট ও লক করা হয়েছে।'
          : 'Vault successfully encrypted with AES-GCM and locked.'
      );
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (e: any) {
      setErrorMsg(e.message || 'Encryption failed');
    }
  };

  // Unlock vault: decrypt payload using passphrase
  const handleUnlockVault = async () => {
    if (!encryptedPayload) {
      // First time unlocking with default sample records
      if (passphrase.length >= 6) {
        setIsUnlocked(true);
        setRecords(SAMPLE_FICTIONAL_RECORDS);
        setErrorMsg('');
      } else {
        setErrorMsg(
          isBn ? 'পাসফ্রেজ কমপক্ষে ৬ অক্ষরের হতে হবে।' : 'Passphrase must be at least 6 characters.'
        );
      }
      return;
    }

    try {
      setErrorMsg('');
      const decrypted = await decryptVaultRecords(encryptedPayload, passphrase);
      setRecords(decrypted);
      setIsUnlocked(true);
      setSuccessMsg(isBn ? 'ভল্ট সফলভাবে আনলক হয়েছে।' : 'Vault unlocked successfully.');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (e: any) {
      setErrorMsg(
        isBn
          ? 'ভুল পাসফ্রেজ! ক্রিপ্টোগ্রাফিক যাচাইকরণ ব্যর্থ হয়েছে।'
          : 'Incorrect passphrase! Cryptographic authentication failed.'
      );
    }
  };

  // Completely wipe vault
  const handleWipeVault = () => {
    setRecords([]);
    setEncryptedPayload(null);
    setPassphrase('');
    setIsUnlocked(false);
    setErrorMsg('');
    setSuccessMsg(
      isBn ? 'মেমোরি থেকে ভল্টের সমস্ত তথ্য নিশ্চিহ্ন করা হয়েছে।' : 'Vault completely wiped from memory.'
    );
  };

  const handleAddSample = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newText.trim()) return;

    const newRec: FictionalVaultRecord = {
      id: `rec_${Date.now()}`,
      title: newTitle.trim(),
      category: 'fictional_evidence',
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      directText: newText.trim(),
      metadata: {
        platform: 'Fictional Sandbox',
        senderPseudonym: 'Participant_X',
        hasRedaction: true,
      },
    };

    setRecords((prev) => [...prev, newRec]);
    setNewTitle('');
    setNewText('');
  };

  return (
    <div className="max-w-content mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-brand-teal text-sm font-semibold mb-1">
          <FileKey2 className="w-4 h-4" />
          <span>{isBn ? 'মডিউল ১০: এভিডেন্স ওয়ার্কস্পেস (কনসেপ্ট প্রোটোটাইপ)' : 'Module 10: Evidence Workspace (Concept Sandbox)'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-brand-slate">
          {isBn ? 'ক্লায়েন্ট-সাইড এনক্রিপ্টেড ভল্ট প্রদর্শনী' : 'Client-Side Encrypted Evidence Vault Sandbox'}
        </h1>
        <p className="text-sm text-brand-muted mt-1 leading-relaxed">
          {isBn
            ? 'ভবিষ্যতের নিরাপদ প্রমাণ সংরক্ষণের জন্য ওয়েব ক্রিপ্টো (AES-GCM + PBKDF2) পরিচালিত ক্লায়েন্ট-সাইড এনক্রিপশন ডেমো।'
            : 'Fictional-only prototype showcasing zero-server authenticated encryption (AES-GCM 256-bit) via browser Web Crypto API.'}
        </p>
      </div>

      {/* Strict Ethical & Boundary Banner */}
      <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-r-xl text-xs text-red-950 mb-6 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-red-900 block mb-0.5">
            {isBn ? 'কঠোর নৈতিক ও প্রযুক্তিগত সীমাবদ্ধতা বিজ্ঞপ্তি:' : 'Strict Ethical Boundary & Sandbox Notice:'}
          </span>
          <p className="leading-relaxed text-red-800">
            {isBn
              ? 'হ্যাকাথন প্রোটোটাইপ হিসেবে এটি কেবল কাল্পনিক টেক্সট রেকর্ডের জন্য তৈরি। আমরা বাস্তব কোনো ব্যক্তিগত বা সংবেদনশীল ছবি বা নথি গ্রহণ বা আপলোড করি না। বাস্তব প্রমাণ সংরক্ষণের আগে বিশেষজ্ঞ নিরাপত্তা নিরীক্ষা ও সারভাইভার সুরক্ষা অডিট বাধ্যতামূলক।'
              : 'This is a fictional prototype demonstration. We strictly do NOT accept or store real intimate images or survivor files. Real-world evidence storage requires independent institutional security audits before any deployment.'}
          </p>
        </div>
      </div>

      {/* Lock / Unlock Control Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-xs ${
                isUnlocked ? 'bg-emerald-600' : 'bg-brand-deep'
              }`}
            >
              {isUnlocked ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-base font-bold text-brand-slate">
                {isUnlocked
                  ? isBn ? 'ভল্ট আনলকড (মেমোরিতে সক্রিয়)' : 'Vault Unlocked (Active in RAM)'
                  : isBn ? 'ভল্ট লকড (এনক্রিপ্টেড বা নিষ্ক্রিয়)' : 'Vault Locked (Encrypted / Inactive)'}
              </h2>
              <p className="text-xs text-brand-muted">
                {isUnlocked
                  ? isBn ? 'রেকর্ডগুলো কেবল ব্রাউজারের মেমোরিতে রয়েছে।' : 'Plaintext records exist only in RAM.'
                  : isBn ? 'পাসফ্রেজ ছাড়া ভেতরের কোনো ডেটা দেখা সম্ভব নয়।' : 'Ciphertext protected with PBKDF2 & AES-GCM 256-bit.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isUnlocked ? (
              <button
                onClick={handleLockVault}
                className="bg-brand-deep hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition flex items-center gap-1.5 shadow-xs"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{isBn ? 'এনক্রিপ্ট করে লক করুন' : 'Encrypt & Lock Vault'}</span>
              </button>
            ) : (
              <button
                onClick={handleUnlockVault}
                className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition flex items-center gap-1.5 shadow-xs"
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>{isBn ? 'পাসফ্রেজ দিয়ে আনলক করুন' : 'Unlock Vault'}</span>
              </button>
            )}

            <button
              onClick={handleWipeVault}
              className="bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 text-xs px-3 py-2.5 rounded-lg transition flex items-center gap-1"
              title={isBn ? 'সব মুছুন' : 'Wipe all records'}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isBn ? 'মেমোরি মুছুন' : 'Wipe'}</span>
            </button>
          </div>
        </div>

        {/* Passphrase Input */}
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {isBn ? 'ভল্ট পাসফ্রেজ (গোপন চাবি):' : 'Vault Passphrase (Secret Key):'}
            </label>
            <input
              type="password"
              value={passphrase}
              onChange={(e) => setPassphrase(e.target.value)}
              placeholder={isBn ? 'কমপক্ষে ৬ অক্ষরের পাসফ্রেজ দিন' : 'Enter passphrase (min 6 characters)'}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-teal"
            />
          </div>
          <div className="text-[11px] text-slate-500 max-w-xs leading-relaxed self-end pb-1">
            {isBn
              ? 'PBKDF2 অ্যালগরিদম ১০০,০০০ রাউন্ড হ্যাশিং দিয়ে এই পাসফ্রেজ থেকে ২৫৬-বিট কি তৈরি করে।'
              : 'PBKDF2 derives an AES-GCM-256 key via 100,000 SHA-256 iterations.'}
          </div>
        </div>

        {/* Status messages */}
        {errorMsg && (
          <div className="mt-3 bg-red-50 border border-red-200 text-red-800 rounded-lg p-2.5 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="mt-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg p-2.5 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}
      </div>

      {/* Encrypted Raw Ciphertext Inspection Box (When Locked) */}
      {!isUnlocked && encryptedPayload && (
        <div className="bg-slate-900 text-slate-200 rounded-xl p-5 mb-6 font-mono text-[11px] space-y-2 border border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-teal-400 font-bold border-b border-slate-800 pb-2">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-4 h-4" />
              <span>{isBn ? 'এনক্রিপ্টেড পেলোড (ক্রিপ্টোগ্রাফিক অবস্থা)' : 'Encrypted Ciphertext Inspection (Zero Plaintext)'}</span>
            </span>
            <span className="text-slate-400 text-[10px]">{encryptedPayload.recordsCount} records encrypted</span>
          </div>
          <div><strong className="text-slate-400">AES-GCM Salt (16 bytes):</strong> {encryptedPayload.saltHex}</div>
          <div><strong className="text-slate-400">Random IV (12 bytes):</strong> {encryptedPayload.ivHex}</div>
          <div className="break-all"><strong className="text-slate-400">Ciphertext (Hex):</strong> {encryptedPayload.ciphertextHex.slice(0, 80)}...</div>
          <p className="text-teal-300 text-[10px] pt-1">
            {isBn
              ? '✓ পাসফ্রেজ ছাড়া এই সাইফারটেক্সট থেকে কোনো তথ্য উদ্ধার অসম্ভব। কোনো ক্লাউড সার্ভারে এটি পাঠানো হয়নি।'
              : '✓ Cryptographically authenticated ciphertext. Impossible to read without the exact PBKDF2 passphrase.'}
          </p>
        </div>
      )}

      {/* Unlocked Records List */}
      {isUnlocked && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600">
              {isBn ? 'কাল্পনিক ডেমো রেকর্ডসমূহ' : 'Fictional Vault Records (RAM View)'}
            </h2>
            <span className="text-xs text-slate-500 font-mono">
              {records.length} {isBn ? 'টি রেকর্ড সংরক্ষিত' : 'records in memory'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {records.map((rec) => (
              <div
                key={rec.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono uppercase bg-brand-tint text-brand-deep px-2 py-0.5 rounded font-bold">
                      {rec.category}
                    </span>
                    <span className="text-[11px] text-slate-400">{rec.date}</span>
                  </div>

                  <h3 className="text-sm font-bold text-brand-slate mb-1">
                    {rec.title}
                  </h3>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 my-2 font-mono text-xs text-slate-800 break-words">
                    "{rec.directText}"
                  </div>
                </div>

                <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Sender: {rec.metadata.senderPseudonym}</span>
                  <span className="text-emerald-700 font-medium">Sample Protected</span>
                </div>
              </div>
            ))}
          </div>

          {/* Add Sample Record Form */}
          <form
            onSubmit={handleAddSample}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3"
          >
            <h3 className="text-xs font-bold uppercase text-slate-500 tracking-wider">
              {isBn ? 'নতুন কাল্পনিক নমুনা যোগ করুন' : 'Add New Fictional Sandbox Record'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={isBn ? 'নমুনার শিরোনাম (যেমন: চ্যাট স্ক্রিনশট লগ)' : 'Record title'}
                className="p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-teal"
              />
              <input
                type="text"
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                placeholder={isBn ? 'নমুনা টেক্সট...' : 'Direct sample text...'}
                className="p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-teal"
              />
            </div>
            <button
              type="submit"
              className="bg-brand-teal hover:bg-teal-600 text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
            >
              {isBn ? 'রেকর্ড যুক্ত করুন' : 'Add Record to Vault'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
