import React, { useState } from 'react';
import {
  Users,
  ShieldCheck,
  ArrowRight,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  PhoneCall,
  BookOpen,
} from 'lucide-react';
import { useSession } from '../state/session';
import { BYSTANDER_FLOWS } from '../content/bystanderFlows';
import { BystanderFlow } from '../types';
import { Link } from 'react-router-dom';

export const Bystander: React.FC = () => {
  const { language } = useSession();
  const isBn = language === 'bn';

  const [activeFlowId, setActiveFlowId] = useState<string>(BYSTANDER_FLOWS[0].id);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const activeFlow = BYSTANDER_FLOWS.find((f) => f.id === activeFlowId) || BYSTANDER_FLOWS[0];

  const handleSelectFlow = (id: string) => {
    setActiveFlowId(id);
    setSelectedAnswers({});
  };

  const handleSelectOption = (stepId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [stepId]: optionIndex,
    }));
  };

  return (
    <div className="max-w-content mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-brand-teal text-sm font-semibold mb-1">
          <Users className="w-4 h-4" />
          <span>{isBn ? 'মডিউল ০৬: বাইস্ট্যান্ডার টুলকিট' : 'Module 06: Bystander Toolkit'}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-brand-slate">
          {isBn ? 'বন্ধু ও সহমর্মীদের জন্য নিরাপদ সহায়তা গাইড' : 'Safe Support Practice for Friends & Peers'}
        </h1>
        <p className="text-sm text-brand-muted mt-1 leading-relaxed">
          {isBn
            ? 'কোনো বন্ধু যখন সাইবার হয়রানি বা ব্ল্যাকমেইলের শিকার হন, তখন ক্ষতিকর জেরা না করে কীভাবে দায়িত্বশীলভাবে পাশে দাঁড়াবেন তা শিখুন।'
            : 'Practical non-judgmental guidance for students and friends when someone discloses abuse or when intimate media circulates.'}
        </p>
      </div>

      {/* Flow Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
        {BYSTANDER_FLOWS.map((flow) => {
          const isCurrent = flow.id === activeFlow.id;
          return (
            <button
              key={flow.id}
              onClick={() => handleSelectFlow(flow.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition border ${
                isCurrent
                  ? 'bg-brand-deep text-white border-brand-deep shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-200'
              }`}
            >
              <span>{flow.title[language]}</span>
            </button>
          );
        })}
      </div>

      {/* Active Flow Container */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono uppercase bg-brand-tint text-brand-deep px-2 py-0.5 rounded font-bold">
              {activeFlow.badge[language]}
            </span>
            <span className="text-xs text-slate-400">
              {isBn ? 'বাস্তবসম্মত সহায়তা অনুশীলন' : 'Peer Allyship Flow'}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-brand-slate">
            {activeFlow.title[language]}
          </h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            {activeFlow.situation[language]}
          </p>
        </div>

        {/* Golden Rule Banner */}
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg text-xs text-amber-950 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">{isBn ? 'সোনালী নিয়ম (Golden Rule): ' : 'Golden Rule: '}</span>
            <span>{activeFlow.goldenRule[language]}</span>
          </div>
        </div>

        {/* Target Goal */}
        <div className="bg-teal-50/60 border border-teal-200 p-3.5 rounded-lg text-xs text-teal-950">
          <strong className="block mb-0.5 text-teal-900">{isBn ? 'মূল লক্ষ্য:' : 'Core Objective:'}</strong>
          <span>{activeFlow.targetGoal[language]}</span>
        </div>

        {/* Step-by-Step Interactive Questions */}
        <div className="space-y-6 pt-2">
          {activeFlow.steps.map((step, stepIndex) => {
            const chosenOptionIndex = selectedAnswers[step.id];
            const hasChosen = chosenOptionIndex !== undefined;

            return (
              <div key={step.id} className="border-t border-slate-100 pt-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-brand-teal text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {stepIndex + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-brand-slate">
                      {step.question[language]}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {step.contextHint[language]}
                    </p>
                  </div>
                </div>

                {/* Option Buttons */}
                <div className="grid grid-cols-1 gap-2.5 pl-8">
                  {step.options.map((opt, optIndex) => {
                    const isSelected = chosenOptionIndex === optIndex;
                    return (
                      <button
                        key={optIndex}
                        onClick={() => handleSelectOption(step.id, optIndex)}
                        className={`p-3.5 rounded-lg text-left text-xs transition border flex items-start justify-between gap-3 ${
                          isSelected
                            ? opt.isRecommended
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 ring-1 ring-emerald-400 font-semibold'
                              : 'bg-red-50 border-red-300 text-red-950 ring-1 ring-red-300 font-semibold'
                            : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-white hover:border-slate-300'
                        }`}
                      >
                        <span className="leading-relaxed">{opt.text[language]}</span>
                        {isSelected && (
                          <span className="shrink-0 text-xs mt-0.5">
                            {opt.isRecommended ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <AlertTriangle className="w-4 h-4 text-red-600" />
                            )}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Feedback for chosen option */}
                {hasChosen && (
                  <div className="pl-8 animate-fade-in">
                    {(() => {
                      const opt = step.options[chosenOptionIndex];
                      return (
                        <div
                          className={`p-3 rounded-lg border text-xs leading-relaxed ${
                            opt.isRecommended
                              ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                              : 'bg-red-50/60 border-red-200 text-red-900'
                          }`}
                        >
                          <div className="font-semibold mb-1">
                            {opt.isRecommended
                              ? isBn ? '✓ সঠিক ও নিরাপদ পন্থা:' : '✓ Recommended Practice:'
                              : isBn ? '✕ ঝুঁকিপূর্ণ বিবেচনা:' : '✕ Cautionary Risk:'}
                          </div>
                          <p>{opt.guidance[language]}</p>
                          {opt.riskNotice && (
                            <p className="font-bold text-red-700 mt-1">
                              ! {opt.riskNotice[language]}
                            </p>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Navigation Links */}
        <div className="border-t border-slate-200 pt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setSelectedAnswers({})}
            className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isBn ? 'উত্তরগুলো রিসেট করুন' : 'Reset selections'}</span>
          </button>

          <div className="flex items-center gap-2">
            <Link
              to="/academy"
              className="text-xs text-brand-teal hover:underline flex items-center gap-1 font-semibold"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isBn ? 'একাডেমিতে আরও সিনারিও' : 'Defence Academy'}</span>
            </Link>
            <span className="text-slate-300">|</span>
            <Link
              to="/support"
              className="text-xs text-brand-teal hover:underline flex items-center gap-1 font-semibold"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{isBn ? 'জরুরি সাপোর্ট নম্বর' : 'Verified Hotlines'}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
