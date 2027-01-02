import { useState } from 'react';
import { Check, RotateCcw, Calendar as CalendarIcon, MapPin, Clock } from 'lucide-react';
import { BRAND_PRESETS, type BrandPreset } from '../../appearance';
import { INITIAL_SAMPLING_REQUESTS, type SamplingRequest } from '../../data/mockData';

const STATUS_STYLES: Record<SamplingRequest['status'], string> = {
    pendiente: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    confirmada: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
    reprogramada: 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
};

interface Props {
    preset: BrandPreset;
}

export function SamplingCalendarTab({ preset }: Props) {
    const brand = BRAND_PRESETS[preset];
    const [requests, setRequests] = useState<SamplingRequest[]>(INITIAL_SAMPLING_REQUESTS);
    const [lastSnapshot, setLastSnapshot] = useState<SamplingRequest[] | null>(null);
    const [selectedDate, setSelectedDate] = useState<string>('2027-01-04');

    const updateStatus = (id: string, status: SamplingRequest['status']) => {
        setLastSnapshot(requests);
        setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    };

    const handleUndo = () => {
        if (!lastSnapshot) return;
        setRequests(lastSnapshot);
        setLastSnapshot(null);
    };

    const uniqueDates = Array.from(new Set(requests.map((r) => r.date))).sort();
    const visibleRequests = selectedDate
        ? requests.filter((r) => r.date === selectedDate)
        : requests;

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => setSelectedDate('')}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${selectedDate === ''
                                ? `bg-gradient-to-r ${brand.gradient} text-white shadow-sm`
                                : 'border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                            }`}
                    >
                        Todas las fechas ({requests.length})
                    </button>
                    {uniqueDates.map((d) => (
                        <button
                            key={d}
                            onClick={() => setSelectedDate(d)}
                            className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${selectedDate === d
                                    ? `bg-gradient-to-r ${brand.gradient} text-white shadow-sm`
                                    : 'border border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                                }`}
                        >
                            {d}
                        </button>
                    ))}
                </div>

                {lastSnapshot && (
                    <button
                        onClick={handleUndo}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Deshacer
                    </button>
                )}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
                {visibleRequests.map((req) => (
                    <div
                        key={req.id}
                        className={`rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`}
                    >
                        <div className="flex items-start justify-between gap-2">
                            <div>
                                <h4 className="font-semibold text-slate-900 dark:text-white">
                                    {req.companyName}
                                </h4>
                                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                                    <span className="inline-flex items-center gap-1">
                                        <CalendarIcon className="h-3.5 w-3.5" /> {req.date}
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <Clock className="h-3.5 w-3.5" /> {req.slot}
                                    </span>
                                </div>
                            </div>
                            <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[req.status]}`}>
                                {req.status}
                            </span>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                            {req.services.map((s) => (
                                <span
                                    key={s}
                                    className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                                >
                                    {s}
                                </span>
                            ))}
                        </div>

                        <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                            <MapPin className="h-3.5 w-3.5 shrink-0" />
                            {req.address} · Recibe: {req.contactName}
                        </p>

                        {req.status !== 'confirmada' && (
                            <div className="mt-4 flex gap-2">
                                <button
                                    onClick={() => updateStatus(req.id, 'confirmada')}
                                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                                >
                                    <Check className="h-3.5 w-3.5" />
                                    Confirmar fecha
                                </button>
                                <button
                                    onClick={() => updateStatus(req.id, 'reprogramada')}
                                    className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                                >
                                    Reprogramar
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
