import React, { useState } from 'react';
import {
  FileText,
  Download,
  Printer,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertTriangle,
  Plus,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { useSession } from '../state/session';
import {
  createReportDraftFromIncidents,
  formatReportAsFormalText,
  redactText,
} from '../engine/report';
import { IncidentReportDraft } from '../types';

export const Report: React.FC = () => {
  const { language, incidents, findings } = useSession();
  const isBn = language === 'bn';

  const [incidentDate, setIncidentDate] = useState(
    incidents[0]?.relativeDate || (isBn ? 'নভেম্বর ২০২৬' : 'November 2026')
  );
  const [platform, setPlatform] = useState('Facebook / Messenger');
  const [impactWords, setImpactWords] = useState('');
  const [requestedSupport, setRequestedSupport] = useState('');
  const [customQuotes, setCustomQuotes] = useState<string[]>(
    incidents.map((i) => i.text || '').filter(Boolean)
  );
  const [newQuoteInput, setNewQuoteInput] = useState('');
  const [isRedacted, setIsRedacted] = useState(true);
  const [showExportModal, setShowExportModal] = useState(false);

  const handleAddQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuoteInput.trim()) return;
    setCustomQuotes((prev) => [...prev, newQuoteInput.trim()]);
    setNewQuoteInput('');
  };

  const handleRemoveQuote = (idx: number) => {
    setCustomQuotes((prev) => prev.filter((_, i) => i !== idx));
  };

  const draft: IncidentReportDraft = {
    id: `rep_${Date.now()}`,
    createdAt: new Date().toLocaleDateString(isBn ? 'bn-BD' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    incidentDate,
    platformOrChannel: platform,
    directQuotes: customQuotes,
    observedBehaviors: incidents.map((i) => i.category || 'online_harassment'),
    impactInUserWords: impactWords,
    requestedSupport,
    systemFindingsNotice:
      findings.length > 0
        ? findings.map((f) => f.explanation[language]).join('; ')
        : isBn ? 'কোনো স্বয়ংক্রিয় এআই ফাইন্ডিং নেই' : 'No automatic engine finding',
    redacted: isRedacted,
  };

  const formattedText = formatReportAsFormalText(draft, language);

  const handleDownload = () => {
    const blob = new Blob([formattedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Protirodh_Incident_Report_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setShowExportModal(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-content mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-brand-teal text-sm font-semibold mb-1">
            <FileText className="w-4 h-4" />
            <span>{isBn ? 'মডিউল ০৯: ইনসিডেন্ট রিপোর্ট বিল্ডার' : 'Module 09: Incident Report Builder'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-brand-slate">
            {isBn ? 'আনুষ্ঠানিক সহায়তার জন্য বিবরণী খসড়া তৈরি' : 'Structured Incident Report Builder'}
          </h1>
          <p className="text-sm text-brand-muted mt-1 leading-relaxed">
            {isBn
              ? 'পুলিশ সাইবার সাপোর্ট (PCSW), লিগ্যাল এইড বা শিক্ষাপ্রতিষ্ঠানের প্রক্টরিয়াল বডির কাছে জমা দেওয়ার মতো সুসংগঠিত নিরপেক্ষ খসড়া তৈরি করুন।'
              : 'Generate an auditable, structured summary distinguishing direct message quotes from user impact and system findings.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold px-3.5 py-2 rounded-lg transition flex items-center gap-1.5 shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{isBn ? 'প্রিন্ট' : 'Print'}</span>
          </button>
          <button
            onClick={() => setShowExportModal(true)}
            className="bg-brand-teal hover:bg-teal-600 text-white text-xs font-semibold px-4 py-2 rounded-lg transition flex items-center gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isBn ? 'রিপোর্ট ডাউনলোড (.TXT)' : 'Export Draft'}</span>
          </button>
        </div>
      </div>

      {/* Legal & Neutrality Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3 text-xs text-amber-950">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">
            {isBn ? 'নিরপেক্ষ খসড়া নীতিমালা: ' : 'Objective Documentation Notice: '}
          </span>
          <span>
            {isBn
              ? 'এই টুলটি অভিযোগকে সরাসরি কোনো আইনি রায় বা চূড়ান্ত সিদ্ধান্তে রূপান্তর করে না। এটি আপনার লিখিত বার্তা এবং বাস্তবসম্মত তথ্যকে সুবিন্যস্তভাবে সাজিয়ে দেয় যাতে আইনি সেবাকর্মীরা তা স্পষ্ট বুঝতে পারেন।'
              : 'This tool does not automatically convert allegations into legal conclusions or court findings. It formats dates, quotes, and impact objectively for legal review.'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form Fields */}
        <div className="lg:col-span-7 space-y-4">
          {/* Metadata Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h2 className="text-xs font-bold uppercase text-slate-500 tracking-wider">
              {isBn ? 'ঘটনার প্রাথমিক তথ্য' : 'Incident Context & Channel'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {isBn ? 'ঘটনার সময়কাল / তারিখ:' : 'Approximate Period / Date:'}
                </label>
                <input
                  type="text"
                  value={incidentDate}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-teal"
                  placeholder="e.g. 24 November 2026"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {isBn ? 'যে মাধ্যমে ঘটেছে (Platform):' : 'Platform / Service:'}
                </label>
                <input
                  type="text"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-teal"
                  placeholder="e.g. WhatsApp, Messenger, Instagram"
                />
              </div>
            </div>
          </div>

          {/* Direct Verbatim Quotes Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase text-slate-500 tracking-wider">
                {isBn ? 'সরাসরি উদ্ধৃতি (Verbatim Message Quotes)' : 'Direct Verbatim Quotes'}
              </h2>
              <span className="text-[11px] text-slate-400">
                {customQuotes.length} {isBn ? 'টি উদ্ধৃতি' : 'recorded'}
              </span>
            </div>

            <p className="text-xs text-brand-muted">
              {isBn
                ? 'বার্তার অবিকৃত টেক্সট আলাদা রাখা জরুরি যাতে তদন্তকারী কর্মকর্তা নিশ্চিত হতে পারেন।'
                : 'Keep exact message text separated from your commentary or inferences.'}
            </p>

            {customQuotes.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-2">
                {isBn ? 'কোনো উদ্ধৃতি যোগ করা হয়নি।' : 'No direct quotes recorded.'}
              </p>
            ) : (
              <div className="space-y-2">
                {customQuotes.map((quote, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs flex items-start justify-between gap-2"
                  >
                    <span className="font-mono text-slate-800 break-words">
                      "{quote}"
                    </span>
                    <button
                      onClick={() => handleRemoveQuote(idx)}
                      className="text-slate-300 hover:text-red-600 transition p-1 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Add quote input */}
            <form onSubmit={handleAddQuote} className="flex gap-2 pt-2">
              <input
                type="text"
                value={newQuoteInput}
                onChange={(e) => setNewQuoteInput(e.target.value)}
                placeholder={isBn ? 'নতুন বার্তার উদ্ধৃতি লিখুন...' : 'Add another exact message quote...'}
                className="flex-1 text-xs p-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-teal"
              />
              <button
                type="submit"
                className="bg-brand-deep hover:bg-slate-800 text-white text-xs px-3 py-2 rounded-lg font-medium flex items-center gap-1 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isBn ? 'যোগ' : 'Add'}</span>
              </button>
            </form>
          </div>

          {/* Impact & Requested Support */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                {isBn
                  ? 'আপনার অভিজ্ঞতার বিবরণ ও মানসিক/সামাজিক প্রভাব (ভুক্তভোগীর ভাষায়):'
                  : 'Experienced Harm & Impact (In Your Own Words):'}
              </label>
              <textarea
                value={impactWords}
                onChange={(e) => setImpactWords(e.target.value)}
                rows={3}
                className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-teal"
                placeholder={
                  isBn
                    ? 'যেমন: এর ফলে মানসিক চাপ, পড়াশোনায় ব্যাঘাত, পরিবার বা বন্ধুদের সাথে যোগাযোগে আতঙ্ক...'
                    : 'Describe emotional distress, disruption to classes or work, fear of physical presence...'
                }
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                {isBn
                  ? 'আপনি কী ধরনের সহায়তা বা প্রতিকার চান?'
                  : 'Requested Remedy / Desired Support:'}
              </label>
              <textarea
                value={requestedSupport}
                onChange={(e) => setRequestedSupport(e.target.value)}
                rows={2}
                className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-teal"
                placeholder={
                  isBn
                    ? 'যেমন: ছবি সোশ্যাল মিডিয়া থেকে স্থায়ী অপসারণ, প্রাতিষ্ঠানিক বিচার, জিডি বা আইনি কাউন্সেলিং...'
                    : 'e.g. Permanent removal of leaked photos, disciplinary complaint, cyber police assistance...'
                }
              />
            </div>
          </div>
        </div>

        {/* Right Column: Live Formatted Draft Preview with Redaction Toggle */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs sticky top-24">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isBn ? 'আনুষ্ঠানিক প্রতিবেদন প্রিভিউ' : 'Official Report Preview'}
              </h2>
              <button
                onClick={() => setIsRedacted(!isRedacted)}
                className={`text-xs px-2.5 py-1 rounded transition flex items-center gap-1.5 border ${
                  isRedacted
                    ? 'bg-brand-tint text-brand-deep border-teal-300 font-semibold'
                    : 'bg-slate-100 text-slate-600 border-slate-200'
                }`}
              >
                {isRedacted ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{isBn ? 'নাম ও ফোন নম্বর গোপন' : 'Redaction Enabled'}</span>
              </button>
            </div>

            <pre className="bg-slate-900 text-slate-200 p-4 rounded-lg font-mono text-[11px] leading-relaxed overflow-x-auto max-h-[460px] whitespace-pre-wrap select-all">
              {formattedText}
            </pre>

            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1 text-emerald-600 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                {isBn ? '১০০% ব্রাউজার মেমোরিতে প্রসেসকৃত' : 'Processed in browser memory'}
              </span>
              <span>{isBn ? 'সার্ভারে কিছু যায় না' : 'Zero transmission'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2.5 text-amber-600 font-bold text-base">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span>{isBn ? 'ডাউনলোড নিশ্চিতকরণ' : 'Confirm Report Export'}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isBn
                ? 'এই প্রতিবেদনটি আপনার ডিভাইসে ফাইল হিসেবে সংরক্ষিত হবে। অন্য কেউ আপনার ডাউনলোড ফোল্ডার দেখলে এটি চোখে পড়তে পারে। আপনি কি নিশ্চিত যে আপনি এটি এক্সপোর্ট করতে চান?'
                : 'This draft will download to your device. If your phone or computer is shared, consider saving it to a disguised location or printing on a secure device. Proceed?'}
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowExportModal(false)}
                className="text-xs text-slate-600 hover:text-slate-800 px-4 py-2"
              >
                {isBn ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                onClick={handleDownload}
                className="bg-brand-teal hover:bg-teal-600 text-white text-xs font-semibold px-4 py-2 rounded-lg"
              >
                {isBn ? 'হ্যাঁ, ডাউনলোড করুন' : 'Confirm Export'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
