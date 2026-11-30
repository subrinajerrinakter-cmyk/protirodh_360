import {
  ArrowRight,
  BookOpen,
  Lock,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Users,
  FileText,
  KeyRound,
  Sparkles,
  Shield,
  EyeOff,
  Cpu,
  CloudSun,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useSession } from '../state/session';

export function Home() {
  const { language, loadJourney } = useSession();
  const navigate = useNavigate();
  const bn = language === 'bn';

  const tools = [
    {
      to: '/plan',
      icon: ShieldCheck,
      title: bn ? 'নিরাপত্তা পরিকল্পনা' : 'Make a safety plan',
      description: bn ? 'নিজের জন্য নিরাপদ পদক্ষেপ বেছে নিন।' : 'Choose steps you can take safely.',
    },
    {
      to: '/shield',
      icon: Lock,
      title: bn ? 'ডিভাইস সুরক্ষিত করুন' : 'Secure your devices',
      description: bn ? 'লগইন ও লোকেশন শেয়ারিং পরীক্ষা করুন।' : 'Review logins and location sharing.',
    },
    {
      to: '/academy',
      icon: BookOpen,
      title: bn ? 'উদাহরণ দিয়ে শিখুন' : 'Practice with examples',
      description: bn ? 'কাল্পনিক পরিস্থিতিতে কী করবেন, দেখে নিন।' : 'Explore what to do in fictional situations.',
    },
    {
      to: '/bystander',
      icon: Users,
      title: bn ? 'বন্ধু ও সহমর্মী গাইড' : 'Bystander toolkit',
      description: bn ? 'কোনো বন্ধু কষ্টে থাকলে কীভাবে নিরাপদ পাশে দাঁড়াবেন।' : 'Support a friend without vigilante escalation.',
    },
    {
      to: '/report',
      icon: FileText,
      title: bn ? 'প্রতিবেদন খসড়া তৈরি' : 'Incident report builder',
      description: bn ? 'আনুষ্ঠানিক সহায়তার জন্য প্রমাণ ও বিবরণ সাজান।' : 'Format direct quotes and impact for redress.',
    },
    {
      to: '/vault',
      icon: KeyRound,
      title: bn ? 'এনক্রিপ্টেড ভল্ট ডেমো' : 'Encrypted vault sandbox',
      description: bn ? 'ব্রাউজারেই AES-GCM ক্রিপ্টোগ্রাফি দিয়ে লক/আনলক পরীক্ষা।' : 'Zero-server client-side encryption prototype.',
    },
    {
      to: '/weather',
      icon: CloudSun,
      title: bn ? 'আবহাওয়া ছদ্মবেশ (Decoy)' : 'Weather Camouflage Decoy',
      description: bn ? 'মনিটরিং এড়াতে স্ক্রিন গোপন রাখার আবহাওয়া কভার (Celsius ও AQI সহ)।' : 'Disguise screen with Celsius forecast & AQI alerts.',
    },
  ];

  const handleRunFlagshipDemo = () => {
    loadJourney('journey_c_benign_contrast');
    navigate('/detect');
  };

  return (
    <div className="mx-auto max-w-content px-4 pb-12 pt-6 sm:px-6 sm:pt-10">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden rounded-3xl bg-brand-deep px-6 py-9 text-white sm:px-12 sm:py-14 shadow-sm">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-28 -z-10 hidden h-96 w-96 items-center justify-center rounded-full border border-white/15 bg-teal-700/20 md:flex"
        >
          <div className="grid h-64 w-64 place-items-center rounded-full border border-white/15">
            <MessageSquare className="h-20 w-20 text-teal-200/40" strokeWidth={1} />
          </div>
        </div>
        <div className="inline-flex items-center gap-2 bg-brand-teal/40 border border-teal-400/30 text-teal-200 text-xs px-3.5 py-1.5 rounded-full mb-4">
          <Shield className="w-3.5 h-3.5 text-emerald-300" />
          <span>
            {bn ? 'ডিজিটাল সেলফ-ডিফেন্স প্ল্যাটফর্ম | প্রতিরোধ ৩৬০' : 'Digital Self-Defence Platform | PROTIRODH 360'}
          </span>
        </div>
        <h1 className="max-w-xl text-3xl sm:text-5xl font-bold leading-tight tracking-tight">
          {bn ? 'অনলাইনে কিছু নিয়ে চিন্তিত?' : 'Worried about something online?'}
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-teal-50 sm:text-lg">
          {bn
            ? 'ডিজিটাল জেন্ডারভিত্তিক সহিংসতা, ব্ল্যাকমেইল ও নজরদারি বুঝতে এবং নিজের নিয়ন্ত্রণে নিরাপদ পদক্ষেপ বেছে নিতে এখানে শুরু করুন।'
            : 'If an online message makes you uneasy, start here to understand what is happening and decide what to do next.'}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            to="/detect"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 font-semibold text-brand-deep transition hover:bg-teal-50 shadow-xs"
          >
            {bn ? 'বার্তা যাচাই করুন' : 'Check a message'}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link
            to="/support"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/40 px-5 font-semibold transition hover:bg-white/10"
          >
            <PhoneCall aria-hidden="true" className="h-4 w-4" />
            {bn ? 'সহায়তা নিন (হেল্পলাইন)' : 'Get support hotlines'}
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-teal-100">
          <span className="flex items-center gap-1.5">
            <EyeOff className="w-3.5 h-3.5 text-emerald-300" />
            {bn ? 'শূন্য ক্লাউড লগ' : 'Zero server data'}
          </span>
          <span className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-emerald-300" />
            {bn ? '১০০% ব্রাউজার প্রসেসিং' : '100% in-browser CPU'}
          </span>
          <Link to="/privacy" className="underline underline-offset-4 hover:text-white">
            {bn ? 'গোপনীয়তার নিশ্চয়তা জানুন' : 'Privacy guarantees'}
          </Link>
        </div>
      </section>

      {/* Flagship Innovation Card: Context Contrast Demonstration */}
      <section className="mt-8 bg-white border border-teal-200/80 rounded-2xl p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-teal bg-brand-tint px-2.5 py-1 rounded border border-teal-200">
              <Sparkles className="w-3.5 h-3.5" />
              {bn ? 'প্রধান উদ্ভাবন: কনটেক্সট কন্ট্রাস্ট' : 'Core Innovation: Context Contrast'}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-brand-slate mt-2">
              {bn
                ? 'একই বার্তা, কিন্তু ভিন্ন পরিস্থিতি: ফলাফল কীভাবে বদলায়?'
                : 'Same Message, Different Context: How Findings Evolve'}
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-2 leading-relaxed">
              {bn
                ? 'উদাহরণস্বরূপ: "লোকেশন পাঠাও"। সম্মতির ক্ষেত্রে এটি নিরাপদ হলেও অসম্মতি জানানোর পর বারবার চাপ দেওয়া জবরদস্তিমূলক নজরদারি। আমাদের ইঞ্জিন শব্দ না বদলে পরিস্থিতি বুঝে সিদ্ধান্ত দেয়।'
                : 'For example: "Share your location". When consensual, it is completely benign. When refusal is disrespected repeatedly, it escalates to coercive surveillance—with zero changes to the underlying text.'}
            </p>
          </div>

          <button
            onClick={handleRunFlagshipDemo}
            className="bg-brand-deep hover:bg-slate-800 text-white font-semibold px-5 py-3 rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 shrink-0 shadow-xs"
          >
            <span>{bn ? 'ডেমো পরীক্ষা করুন (Journey C)' : 'Try Context Contrast Demo'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* All Tools Grid */}
      <section aria-labelledby="other-tools" className="mt-9">
        <h2 id="other-tools" className="mb-4 text-xl font-semibold text-brand-deep">
          {bn ? 'সকল স্বরক্ষা ও সচেতনতা টুল' : 'Self-Defence & Awareness Modules'}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(({ to, icon: Icon, title, description }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-teal hover:bg-brand-tint shadow-xs"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-deep">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-brand-deep text-sm">{title}</h3>
                <p className="mt-0.5 text-xs text-brand-muted truncate">{description}</p>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-brand-teal transition group-hover:translate-x-0.5"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
