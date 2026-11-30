import { Incident, Finding, IncidentReportDraft } from '../types';

export function createReportDraftFromIncidents(
  selectedIncidents: Incident[],
  findings: Finding[],
  impactWords: string = '',
  requestedSupport: string = '',
  language: 'en' | 'bn' = 'bn'
): IncidentReportDraft {
  const isBn = language === 'bn';

  const directQuotes: string[] = [];
  const observedBehaviors: string[] = [];

  for (const inc of selectedIncidents) {
    if (inc.text && inc.text.trim()) {
      directQuotes.push(inc.text.trim());
    }
    if (inc.category) {
      observedBehaviors.push(inc.category);
    }
  }

  // System findings notice without legal conclusions
  const findingsSummary = findings.length > 0
    ? findings.map((f) => `${f.category} (${f.status})`).join(', ')
    : isBn ? 'কোনো নির্দিষ্ট স্বয়ংক্রিয় ফাইন্ডিং নেই' : 'No automatic system findings';

  const earliestDate = selectedIncidents[0]?.relativeDate || (isBn ? 'সম্প্রতি' : 'Recently');

  return {
    id: `rep_${Date.now()}`,
    createdAt: new Date().toLocaleDateString(isBn ? 'bn-BD' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    incidentDate: earliestDate,
    platformOrChannel: isBn ? 'সোশ্যাল মিডিয়া / মেসেজিং অ্যাপ' : 'Social Media / Messaging App',
    directQuotes,
    observedBehaviors: Array.from(new Set(observedBehaviors)),
    impactInUserWords: impactWords.trim(),
    requestedSupport: requestedSupport.trim(),
    systemFindingsNotice: findingsSummary,
    redacted: false,
  };
}

export function redactText(text: string): string {
  if (!text) return '';
  let res = text;
  // Redact Bangladeshi phone numbers: 01xxxxxxxxx or +8801xxxxxxxxx
  res = res.replace(/(\+?880|0)1[3-9]\d{8}\b/g, '[REDACTED_PHONE]');
  // Redact emails
  res = res.replace(/[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/g, '[REDACTED_EMAIL]');
  // Redact Facebook / Instagram URLs or handles
  res = res.replace(/(facebook|fb|instagram|t\.me)\.com\/[a-zA-Z0-9_.]+/gi, '$1.com/[REDACTED_PROFILE]');
  res = res.replace(/@[a-zA-Z0-9_.]{3,}/g, '@[REDACTED_USER]');
  return res;
}

export function formatReportAsFormalText(draft: IncidentReportDraft, language: 'en' | 'bn' = 'bn'): string {
  const isBn = language === 'bn';
  const lines: string[] = [];

  lines.push('========================================================================');
  lines.push(isBn ? 'ঘটনার বিবরণ ও আনুষ্ঠানিক সহায়তা প্রতিবেদন খসড়া' : 'INCIDENT CHRONOLOGY & ASSISTANCE REPORT DRAFT');
  lines.push(isBn ? 'প্রতিরোধ ৩৬০ | সারভাইভার-সেন্ট্রিক ডিজিটাল সেলফ-ডিফেন্স' : 'PROTIRODH 360 | Survivor-Centred Digital Self-Defence');
  lines.push('========================================================================\n');

  lines.push(isBn ? `প্রতিবেদন তৈরির তারিখ: ${draft.createdAt}` : `Date of Generation: ${draft.createdAt}`);
  lines.push(isBn ? `প্রাথমিক ঘটনার সময়কাল: ${draft.incidentDate}` : `Approximate Incident Period: ${draft.incidentDate}`);
  lines.push(isBn ? `যোগাযোগের মাধ্যম: ${draft.platformOrChannel}` : `Communication Channel: ${draft.platformOrChannel}`);
  lines.push('');

  lines.push(isBn ? '【 ১. সরাসরি উদ্ধৃতি / প্রাপ্ত বার্তার অবিকৃত টেক্সট 】' : '【 1. DIRECT VERBATIM QUOTES / EXACT MESSAGE TEXT 】');
  lines.push(isBn ? '*(আইনি প্রক্রিয়ায় স্ক্রিনশটের অবিকৃত টেক্সট প্রমাণ হিসেবে গুরুত্ব পায়)*' : '*(Direct quotes are separated from personal interpretations for clarity)*');
  if (draft.directQuotes.length === 0) {
    lines.push(isBn ? 'কোনো সরাসরি উদ্ধৃতি লিপিবদ্ধ নেই।' : 'No direct quotes recorded.');
  } else {
    draft.directQuotes.forEach((quote, idx) => {
      const q = draft.redacted ? redactText(quote) : quote;
      lines.push(`  [${idx + 1}] "${q}"`);
    });
  }
  lines.push('');

  lines.push(isBn ? '【 ২. চিহ্নিত অসদাচরণ ও আচরণের ধরন 】' : '【 2. OBSERVED BEHAVIOUR PATTERNS 】');
  if (draft.observedBehaviors.length === 0) {
    lines.push(isBn ? 'নির্দিষ্ট ক্যাটাগরি নির্বাচিত নেই।' : 'No specific category logged.');
  } else {
    draft.observedBehaviors.forEach((b) => {
      lines.push(`  • ${b}`);
    });
  }
  lines.push('');

  lines.push(isBn ? '【 ৩. প্রভাব ও ব্যক্তিগত বিবরণ (ভুক্তভোগীর ভাষায়) 】' : '【 3. IMPACT & EXPERIENCED HARM (IN SURVIVOR\'S OWN WORDS) 】');
  const impact = draft.impactInUserWords
    ? draft.redacted ? redactText(draft.impactInUserWords) : draft.impactInUserWords
    : (isBn ? 'কোনো ব্যক্তিগত বিবরণ যোগ করা হয়নি।' : 'No additional impact text supplied.');
  lines.push(`  ${impact}`);
  lines.push('');

  lines.push(isBn ? '【 ৪. প্রার্থিত প্রতিকার বা সহায়তা 】' : '【 4. REQUESTED SUPPORT / DESIRED REMEDY 】');
  const remedy = draft.requestedSupport
    ? draft.redacted ? redactText(draft.requestedSupport) : draft.requestedSupport
    : (isBn ? 'কাউন্সেলিং, সাইবার সহায়তা বা প্রাতিষ্ঠানিক ব্যবস্থা।' : 'Technical assistance, platform removal, or legal consultation.');
  lines.push(`  ${remedy}`);
  lines.push('');

  lines.push(isBn ? '【 ৫. অ্যালগরিদমিক ফাইন্ডিং বিজ্ঞপ্তি 】' : '【 5. AUTOMATED ENGINE OBSERVATION NOTICE 】');
  lines.push(`  ${draft.systemFindingsNotice}`);
  lines.push(isBn
    ? '  *বিজ্ঞপ্তি: এটি কোনো চূড়ান্ত আইনি সিদ্ধান্ত নয়। এটি কেবল সচেতনতামূলক সারসংক্ষেপ।*'
    : '  *Notice: Engine findings do not constitute formal legal judgment.*');
  lines.push('');

  lines.push('------------------------------------------------------------------------');
  lines.push(isBn
    ? 'জরুরি হেল্পলাইন: পুলিশ সাইবার সাপোর্ট ফর উইমেন (PCSW) - ০১৩২০০০৮৮৮ | জাতীয় জরুরি সেবা - ৯৯৯'
    : 'Emergency Contacts: Police Cyber Support for Women (PCSW) - 01320000888 | National Emergency - 999');
  lines.push('========================================================================');

  return lines.join('\n');
}
