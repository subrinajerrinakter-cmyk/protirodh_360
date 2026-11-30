import React, { useState } from 'react';
import {
  CloudSun,
  Sun,
  CloudRain,
  Wind,
  Droplets,
  AlertTriangle,
  HeartPulse,
  Compass,
  MapPin,
  Shield,
  Eye,
  Calendar,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { useSession } from '../state/session';

interface CityWeather {
  id: string;
  name: { en: string; bn: string };
  tempC: number;
  condition: { en: string; bn: string };
  feelsLikeC: number;
  highC: number;
  lowC: number;
  humidity: number;
  windSpeedKmh: number;
  aqi: number;
  aqiStatus: { en: string; bn: string };
  aqiLevel: 'moderate' | 'unhealthy' | 'hazardous';
  dustAllergy: { en: string; bn: string };
  pollenLevel: { en: string; bn: string };
}

const CITIES: CityWeather[] = [
  {
    id: 'dhaka',
    name: { en: 'Dhaka', bn: 'ঢাকা' },
    tempC: 27,
    condition: { en: 'Hazy Sunshine', bn: 'কুয়াশাচ্ছন্ন রোদ' },
    feelsLikeC: 29,
    highC: 31,
    lowC: 21,
    humidity: 62,
    windSpeedKmh: 11,
    aqi: 168,
    aqiStatus: { en: 'Unhealthy (AQI 168)', bn: 'অস্বাস্থ্যকর (AQI ১৬৮)' },
    aqiLevel: 'unhealthy',
    dustAllergy: { en: 'High Sensitivity Alert', bn: 'ধুলোবালির উচ্চ সতর্কতা' },
    pollenLevel: { en: 'Moderate', bn: 'মাঝারি' },
  },
  {
    id: 'chattogram',
    name: { en: 'Chattogram', bn: 'চট্টগ্রাম' },
    tempC: 28,
    condition: { en: 'Partly Cloudy & Breeze', bn: 'আংশিক মেঘলা ও হাওয়া' },
    feelsLikeC: 30,
    highC: 32,
    lowC: 23,
    humidity: 71,
    windSpeedKmh: 16,
    aqi: 132,
    aqiStatus: { en: 'Unhealthy for Sensitive Groups', bn: 'সংবেদনশীলদের জন্য ক্ষতিকর' },
    aqiLevel: 'moderate',
    dustAllergy: { en: 'Moderate', bn: 'মাঝারি' },
    pollenLevel: { en: 'Low', bn: 'কম' },
  },
  {
    id: 'sylhet',
    name: { en: 'Sylhet', bn: 'সিলেট' },
    tempC: 25,
    condition: { en: 'Mild & Clear', bn: 'মনোরম ও পরিষ্কার' },
    feelsLikeC: 26,
    highC: 29,
    lowC: 19,
    humidity: 65,
    windSpeedKmh: 9,
    aqi: 95,
    aqiStatus: { en: 'Moderate (AQI 95)', bn: 'সহনীয় (AQI ৯৫)' },
    aqiLevel: 'moderate',
    dustAllergy: { en: 'Low Sensitivity', bn: 'স্বাভাবিক' },
    pollenLevel: { en: 'Moderate', bn: 'মাঝারি' },
  },
  {
    id: 'rajshahi',
    name: { en: 'Rajshahi', bn: 'রাজশাহী' },
    tempC: 26,
    condition: { en: 'Dry & Sunny', bn: 'শুষ্ক ও রৌদ্রোজ্জ্বল' },
    feelsLikeC: 27,
    highC: 30,
    lowC: 18,
    humidity: 50,
    windSpeedKmh: 10,
    aqi: 154,
    aqiStatus: { en: 'Unhealthy (AQI 154)', bn: 'অস্বাস্থ্যকর (AQI ১৫৪)' },
    aqiLevel: 'unhealthy',
    dustAllergy: { en: 'High Sensitivity Alert', bn: 'ধুলোবালির উচ্চ ঝুঁকি' },
    pollenLevel: { en: 'Low', bn: 'কম' },
  },
];

export const WeatherCamouflage: React.FC = () => {
  const { language, setLanguage, toggleCamouflageMode } = useSession();
  const isBn = language === 'bn';

  const [selectedCityId, setSelectedCityId] = useState('dhaka');
  const [showExitDialog, setShowExitDialog] = useState(false);

  const city = CITIES.find((c) => c.id === selectedCityId) || CITIES[0];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-teal-500 selection:text-white">
      {/* Top Decoy Navigation Bar */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-content mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-600/30 text-teal-400 flex items-center justify-center border border-teal-500/30">
              <CloudSun className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm tracking-tight flex items-center gap-1.5">
                <span>{isBn ? 'আবহাওয়া ও পরিবেশ মনিটর' : 'Weather & Air Quality Portal'}</span>
                <span className="text-[10px] bg-slate-800 text-teal-400 px-1.5 py-0.5 rounded font-mono">
                  BD Live
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Language toggle */}
            <button
              onClick={() => setLanguage(isBn ? 'en' : 'bn')}
              className="text-xs px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:text-white font-medium border border-slate-700"
            >
              {isBn ? 'English' : 'বাংলা'}
            </button>

            {/* Subtle discreet toggle back to Protirodh 360 */}
            <button
              onClick={toggleCamouflageMode}
              title={isBn ? 'নিরাপত্তা পোর্টাল খুলুন' : 'Open Safety Portal'}
              className="text-xs px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition flex items-center gap-1.5 border border-slate-700 shadow-xs"
            >
              <Shield className="w-3.5 h-3.5 text-teal-400" />
              <span>{isBn ? 'সুরক্ষা পোর্টাল' : 'Safety Portal'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Weather Screen */}
      <main className="max-w-content mx-auto px-4 py-6 space-y-6">
        {/* City Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CITIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCityId(c.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition border ${
                c.id === city.id
                  ? 'bg-teal-500 text-slate-950 border-teal-400 font-bold shadow-xs'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750'
              }`}
            >
              {c.name[language]}
            </button>
          ))}
        </div>

        {/* Hero Current Weather Card (Celsius + Condition) */}
        <div className="bg-gradient-to-br from-slate-800 via-slate-850 to-slate-900 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-teal-400 text-xs font-semibold uppercase tracking-wider mb-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{city.name[language]}, Bangladesh</span>
              </div>

              {/* Large Temperature in Celsius */}
              <div className="flex items-baseline gap-2 my-1">
                <span className="text-6xl sm:text-7xl font-extrabold tracking-tight text-white font-mono">
                  {city.tempC}°C
                </span>
                <span className="text-sm sm:text-base text-slate-400 font-medium">
                  {isBn ? `অনুভূত ${city.feelsLikeC}°C` : `Feels like ${city.feelsLikeC}°C`}
                </span>
              </div>

              <p className="text-lg text-slate-200 font-medium mt-1">
                {city.condition[language]}
              </p>

              <div className="flex items-center gap-4 text-xs text-slate-400 mt-3 font-mono">
                <span>↑ High: {city.highC}°C</span>
                <span>•</span>
                <span>↓ Low: {city.lowC}°C</span>
              </div>
            </div>

            {/* Humidity & Wind Pills */}
            <div className="grid grid-cols-2 gap-3 sm:max-w-xs w-full">
              <div className="bg-slate-900/70 border border-slate-700 rounded-2xl p-3.5 flex items-center gap-3">
                <Droplets className="w-5 h-5 text-teal-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    {isBn ? 'আর্দ্রতা' : 'Humidity'}
                  </div>
                  <div className="text-sm font-bold text-white font-mono">{city.humidity}%</div>
                </div>
              </div>

              <div className="bg-slate-900/70 border border-slate-700 rounded-2xl p-3.5 flex items-center gap-3">
                <Wind className="w-5 h-5 text-teal-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">
                    {isBn ? 'বাতাসের গতি' : 'Wind Speed'}
                  </div>
                  <div className="text-sm font-bold text-white font-mono">{city.windSpeedKmh} km/h</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AQI (Air Quality Index) Section with Unhealthy Alert (Mansurun's requirement) */}
        <div
          className={`rounded-2xl p-5 border shadow-xs transition ${
            city.aqiLevel === 'unhealthy'
              ? 'bg-amber-950/30 border-amber-600/50 text-amber-200'
              : 'bg-slate-800/60 border-slate-700 text-slate-200'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-extrabold uppercase px-2.5 py-1 rounded-md ${
                  city.aqiLevel === 'unhealthy'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-teal-500 text-slate-950'
                }`}
              >
                {city.aqiStatus[language]}
              </span>
              <span className="text-xs text-slate-400">
                {isBn ? 'সার্বক্ষণিক বায়ুমান সূচক' : 'Real-time Air Quality'}
              </span>
            </div>

            <div className="text-xs font-mono text-slate-400">
              PM2.5: 88.4 µg/m³ • PM10: 142.1 µg/m³
            </div>
          </div>

          {/* Unhealthy Warning Alert Banner */}
          {city.aqiLevel === 'unhealthy' && (
            <div className="bg-amber-900/40 border border-amber-500/40 rounded-xl p-3 text-xs text-amber-100 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block mb-0.5">
                  {isBn ? 'সতর্কতা: অস্বাস্থ্যকর বাতাস!' : 'Air Quality Advisory: Unhealthy Air!'}
                </strong>
                <span>
                  {isBn
                    ? 'ধুলোবালি ও ধোঁয়াশার মাত্রা বেশি। শিশু, বয়োবৃদ্ধ ও শ্বাসকষ্টের রোগীরা বাইরে বের হলে মাস্ক পরিধান করুন এবং ভারী ব্যায়াম পরিহার করুন।'
                    : 'Particulate pollution levels exceed safe thresholds. Sensitive individuals should wear an N95 mask outdoors and minimize prolonged exertion.'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Allergies & Daily Health Suggestions (Lusaka's requirement) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Allergies Card */}
          <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <HeartPulse className="w-4 h-4 text-rose-400" />
              <span>{isBn ? 'অ্যালার্জি ও সংবেদনশীলতা পর্যবেক্ষণ' : 'Allergies & Respiratory Tracker'}</span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2.5 bg-slate-900/60 rounded-xl border border-slate-750">
                <span className="text-slate-300">{isBn ? 'ধুলোবালি অ্যালার্জি সূচক:' : 'Dust Allergy Level:'}</span>
                <span className="font-bold text-amber-400">{city.dustAllergy[language]}</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-900/60 rounded-xl border border-slate-750">
                <span className="text-slate-300">{isBn ? 'পোলেন / পরাগরেণু:' : 'Pollen Count:'}</span>
                <span className="font-semibold text-teal-300">{city.pollenLevel[language]}</span>
              </div>

              <div className="flex items-center justify-between p-2.5 bg-slate-900/60 rounded-xl border border-slate-750">
                <span className="text-slate-300">{isBn ? 'ইউভি (UV) রশ্মি সূচক:' : 'UV Index:'}</span>
                <span className="font-semibold text-slate-200">5.4 (Moderate)</span>
              </div>
            </div>
          </div>

          {/* Daily Suggestions Card */}
          <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>{isBn ? 'দৈনন্দিন স্বাস্থ্য ও সুরক্ষা পরামর্শ' : 'Daily Environmental Suggestions'}</span>
            </div>

            <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-teal-400 font-bold">•</span>
                <span>
                  {isBn
                    ? 'দিনের বেলায় কমপক্ষে ২.৫ থেকে ৩ লিটার পরিষ্কার পানি পান করে আর্দ্র থাকুন।'
                    : 'Drink at least 2.5–3 liters of water throughout the day to stay hydrated.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-400 font-bold">•</span>
                <span>
                  {isBn
                    ? 'বিকেলের ব্যস্ত ট্রাফিকের সময়ে ঘরের জানালা বন্ধ রাখুন যাতে ধুলোবালি না ঢোকে।'
                    : 'Keep room windows closed during evening rush hours to limit outdoor dust entry.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-teal-400 font-bold">•</span>
                <span>
                  {isBn
                    ? 'বাইরে বের হলে অ্যান্টি-ডাস্ট মাস্ক সঙ্গে রাখুন।'
                    : 'Carry a protective anti-dust mask when commuting through busy roads.'}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 5-Day Extended Weather Forecast */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            <Calendar className="w-3.5 h-3.5 text-teal-400" />
            <span>{isBn ? 'আগামী ৫ দিনের পূর্বাভাস' : '5-Day Weather Forecast'}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs text-center">
            {[
              { day: isBn ? 'আজ' : 'Today', temp: '27°C', min: '21°C', icon: CloudSun },
              { day: isBn ? 'আগামীকাল' : 'Tomorrow', temp: '28°C', min: '20°C', icon: Sun },
              { day: isBn ? 'বুধ' : 'Wed', temp: '26°C', min: '19°C', icon: CloudSun },
              { day: isBn ? 'বৃহস্পতি' : 'Thu', temp: '27°C', min: '20°C', icon: CloudRain },
              { day: isBn ? 'শুক্র' : 'Fri', temp: '29°C', min: '21°C', icon: Sun },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="bg-slate-900/60 p-3 rounded-xl border border-slate-750">
                  <div className="font-semibold text-slate-300 mb-1">{f.day}</div>
                  <Icon className="w-5 h-5 mx-auto text-teal-400 my-1.5" />
                  <div className="font-mono font-bold text-white">{f.temp}</div>
                  <div className="font-mono text-[10px] text-slate-500">{f.min}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Discreet Footer link back to Protirodh 360 */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            <span>© 2026 Bangladesh Weather & Environmental Portal</span>
          </div>

          {/* Discreet unlock button */}
          <button
            onClick={toggleCamouflageMode}
            className="text-slate-400 hover:text-teal-400 transition flex items-center gap-1.5 text-[11px] underline"
          >
            <Shield className="w-3.5 h-3.5 text-teal-500/70" />
            <span>{isBn ? 'প্রতিরোধ ৩৬০ প্ল্যাটফর্মে প্রবেশ করুন' : 'Unlock Protirodh 360 Platform'}</span>
          </button>
        </div>
      </main>
    </div>
  );
};
