import { useEffect, useState } from 'react';
import { AlertTriangle, ArrowLeft, CloudSun, Droplets, Leaf, Wind } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSession } from '../state/session';

const cities = [
  { name: 'Dhaka', temp: 27, feels: 29, high: 31, low: 21, humidity: 62, wind: 11, condition: 'Hazy sunshine', aqi: 168, dust: 'High', pollen: 'Moderate' },
  { name: 'Chattogram', temp: 28, feels: 30, high: 32, low: 23, humidity: 71, wind: 16, condition: 'Partly cloudy', aqi: 132, dust: 'Moderate', pollen: 'Low' },
  { name: 'Sylhet', temp: 25, feels: 26, high: 29, low: 19, humidity: 65, wind: 9, condition: 'Clear skies', aqi: 95, dust: 'Low', pollen: 'Moderate' },
  { name: 'Rajshahi', temp: 26, feels: 27, high: 30, low: 18, humidity: 50, wind: 10, condition: 'Dry and sunny', aqi: 154, dust: 'High', pollen: 'Low' },
];

const sampleForecasts: Record<string, [number, number][]> = {
  Dhaka: [[32, 20], [30, 19], [31, 20], [33, 21]],
  Chattogram: [[31, 23], [30, 22], [32, 24], [33, 24]],
  Sylhet: [[28, 18], [27, 19], [28, 20], [30, 20]],
  Rajshahi: [[31, 18], [32, 19], [31, 18], [30, 17]],
};

// U.S. EPA AirNow AQI categories, ordered by upper bound.
const bands = [
  { max: 50, label: 'Good', color: 'bg-emerald-100 text-emerald-950', advisory: '' },
  { max: 100, label: 'Moderate', color: 'bg-yellow-100 text-yellow-950', advisory: '' },
  { max: 150, label: 'Unhealthy for sensitive groups', color: 'bg-orange-100 text-orange-950', advisory: 'People sensitive to air pollution should reduce prolonged or heavy outdoor activity.' },
  { max: 200, label: 'Unhealthy', color: 'bg-red-100 text-red-950', advisory: 'Reduce prolonged or heavy outdoor activity. Sensitive groups should avoid it.' },
  { max: 300, label: 'Very unhealthy', color: 'bg-purple-100 text-purple-950', advisory: 'Avoid prolonged or heavy outdoor activity. Sensitive groups should avoid outdoor exertion.' },
  { max: Infinity, label: 'Hazardous', color: 'bg-rose-200 text-rose-950', advisory: 'Avoid outdoor exertion.' },
];

export function WeatherCamouflage() {
  const { isCamouflageMode, setIsCamouflageMode, language } = useSession();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [city, setCity] = useState(cities[0]);
  const band = bands.find(({ max }) => city.aqi <= max) ?? bands[bands.length - 1];

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Weather & Air Quality';
    document.documentElement.lang = 'en';
    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
      document.documentElement.lang = language;
    };
  }, [language]);

  function leaveWeather() {
    if (pathname.replace(/\/+$/, '').toLowerCase() === '/weather') navigate('/', { replace: true });
    if (isCamouflageMode) setIsCamouflageMode(false);
  }

  return (
    <div lang="en" className="min-h-screen bg-sky-50 text-slate-900">
      <header className="border-b border-sky-100 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3 font-bold">
            <CloudSun aria-hidden="true" className="h-6 w-6 text-sky-700" />
            Weather & Air Quality
          </div>
          <button type="button" onClick={leaveWeather} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold hover:bg-sky-50">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Return
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-8 sm:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-3 text-sm font-semibold">
            City
            <select value={city.name} onChange={(event) => setCity(cities.find(({ name }) => name === event.target.value) ?? cities[0])} className="min-h-11 rounded-xl border border-sky-200 bg-white px-3">
              {cities.map(({ name }) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <p className="text-sm text-slate-600">Sample conditions</p>
        </div>

        <div className="grid gap-5 md:grid-cols-[1.3fr_1fr]">
          <section className="rounded-3xl bg-gradient-to-br from-blue-950 to-sky-800 p-6 text-white sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-xl font-semibold">{city.name}, Bangladesh</h1>
                <p className="mt-3 text-6xl font-bold tracking-tight tabular-nums">{city.temp}°C</p>
                <p className="mt-2 text-sky-100">{city.condition} · Feels like {city.feels}°C</p>
                <p className="mt-2 text-sm text-sky-100">High {city.high}°C · Low {city.low}°C</p>
              </div>
              <CloudSun aria-hidden="true" className="h-12 w-12 shrink-0 text-sky-200 sm:h-16 sm:w-16" strokeWidth={1.5} />
            </div>
            <div className="mt-6 flex flex-wrap gap-4 border-t border-white/25 pt-4 text-sm">
              <span className="inline-flex items-center gap-2"><Droplets aria-hidden="true" className="h-4 w-4" /> Humidity {city.humidity}%</span>
              <span className="inline-flex items-center gap-2"><Wind aria-hidden="true" className="h-4 w-4" /> Wind {city.wind} km/h</span>
            </div>
          </section>

          <section aria-live="polite" className="rounded-3xl border border-sky-100 bg-white p-6 sm:p-8">
            <h2 className="text-lg font-bold">Air quality</h2>
            <p className="my-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-4xl font-bold tabular-nums">{city.aqi}</span>
              <span className="text-sm text-slate-600">U.S. AQI</span>
            </p>
            <div className={`rounded-xl p-3 text-sm ${band.color}`}>
              <div className="flex items-center gap-2 font-semibold">
                {band.advisory && <AlertTriangle aria-hidden="true" className="h-4 w-4 shrink-0" />}
                {band.label}
              </div>
              {band.advisory && <p className="mt-1">{band.advisory}</p>}
            </div>
          </section>
        </div>

        <section className="rounded-3xl border border-sky-100 bg-white p-6 sm:p-8">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Leaf aria-hidden="true" className="h-5 w-5 text-emerald-700" /> Allergy outlook
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-sky-50 p-3"><dt>Dust</dt><dd className="mt-1 font-semibold">{city.dust}</dd></div>
            <div className="rounded-xl bg-sky-50 p-3"><dt>Pollen</dt><dd className="mt-1 font-semibold">{city.pollen}</dd></div>
          </dl>
          <p className="mt-4 text-sm text-slate-600">If dust or pollen triggers symptoms for you, check current local conditions before planning outdoor activities.</p>
        </section>

        <section className="rounded-3xl border border-sky-100 bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold">Sample five-day outlook</h2>
          <ol className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[[city.high, city.low], ...sampleForecasts[city.name]].map(([high, low], day) => (
              <li key={day} className="rounded-xl bg-sky-50 p-3 text-sm">
                <p className="font-semibold">Day {day + 1}</p>
                <p className="mt-1 text-slate-600">High {high}°C</p>
                <p className="text-slate-600">Low {low}°C</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
