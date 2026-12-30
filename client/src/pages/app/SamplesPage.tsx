import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    TestTube2,
    Clock,
    CheckCircle2,
    ScanBarcode,
    RotateCcw,
    Link2,
} from 'lucide-react';
import { BRAND_PRESETS, type BrandPreset } from '../../appearance';

type SampleStatus = 'pendiente' | 'tomada' | 'en_lab';
type FilterMode = 'todos' | 'pendiente' | 'tomada';

interface SampleItem {
    sampleId: string;
    orderId: string;
    patient: string;
    study: string;
    container: string;
    dotColor: string;
    takenDate: string;
    status: SampleStatus;
}

const INITIAL_SAMPLES: SampleItem[] = [
    {
        sampleId: 'MUE-4819-A',
        orderId: '#ORD-2026-4819',
        patient: 'Sofía Méndez Ríos',
        study: 'Biometría Hemática Completa',
        container: 'Tubo lila (EDTA)',
        dotColor: 'bg-violet-500',
        takenDate: '29 Dic',
        status: 'pendiente',
    },
    {
        sampleId: 'MUE-4819-B',
        orderId: '#ORD-2026-4819',
        patient: 'Sofía Méndez Ríos',
        study: 'Química Sanguínea (6)',
        container: 'Tubo amarillo (Suero)',
        dotColor: 'bg-amber-400',
        takenDate: '29 Dic',
        status: 'tomada',
    },
    {
        sampleId: 'MUE-4877-A',
        orderId: '#ORD-2026-4877',
        patient: 'Laura Sánchez',
        study: 'Urocultivo con Antibiograma',
        container: 'Frasco estéril',
        dotColor: 'bg-sky-500',
        takenDate: '29 Dic',
        status: 'en_lab',
    },
    {
        sampleId: 'MUE-4805-A',
        orderId: '#ORD-2026-4805',
        patient: 'María Torres',
        study: 'PCR Cuantitativa',
        container: 'Tubo rojo (Sin aditivo)',
        dotColor: 'bg-rose-500',
        takenDate: '29 Dic',
        status: 'pendiente',
    },
];

const STATUS_META: Record<SampleStatus, { label: string; dot: string; cls: string }> = {
    pendiente: {
        label: 'Por tomar',
        dot: 'bg-amber-500',
        cls: 'border border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200',
    },
    tomada: {
        label: 'Tomada',
        dot: 'bg-sky-500',
        cls: 'border border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200',
    },
    en_lab: {
        label: 'En laboratorio',
        dot: 'bg-emerald-500',
        cls: 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200',
    },
};

export function SamplesPage() {
    const { preset } = useOutletContext<{ preset: BrandPreset }>();
    const brand = BRAND_PRESETS[preset];

    const [samples, setSamples] = useState<SampleItem[]>(INITIAL_SAMPLES);
    const [filter, setFilter] = useState<FilterMode>('todos');
    const [search, setSearch] = useState('');
    const [undoState, setUndoState] = useState<{
        sampleId: string;
        prevStatus: SampleStatus;
        label: string;
    } | null>(null);

    const filtered = samples.filter((s) => {
        const matchesFilter = filter === 'todos' ? true : s.status === filter;
        const q = search.trim().toLowerCase();
        const matchesSearch =
            !q ||
            s.sampleId.toLowerCase().includes(q) ||
            s.orderId.toLowerCase().includes(q) ||
            s.patient.toLowerCase().includes(q) ||
            s.study.toLowerCase().includes(q);
        return matchesFilter && matchesSearch;
    });

    const counts = {
        total: samples.length,
        pendiente: samples.filter((s) => s.status === 'pendiente').length,
        tomada: samples.filter((s) => s.status === 'tomada').length,
        enLab: samples.filter((s) => s.status === 'en_lab').length,
    };

    const advanceSample = (sample: SampleItem) => {
        if (sample.status === 'en_lab') return;
        const order: SampleStatus[] = ['pendiente', 'tomada', 'en_lab'];
        const nextStatus = order[Math.min(order.indexOf(sample.status) + 1, order.length - 1)];

        setUndoState({
            sampleId: sample.sampleId,
            prevStatus: sample.status,
            label: `${sample.sampleId} movida a ${STATUS_META[nextStatus].label}`,
        });

        setSamples((prev) =>
            prev.map((s) =>
                s.sampleId === sample.sampleId ? { ...s, status: nextStatus } : s
            )
        );
    };

    const handleUndo = () => {
        if (!undoState) return;
        setSamples((prev) =>
            prev.map((s) =>
                s.sampleId === undoState.sampleId ? { ...s, status: undoState.prevStatus } : s
            )
        );
        setUndoState(null);
    };

    return (
        <div className="space-y-4">
            {/* Barra superior lista para escaneo o búsqueda */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                <div className="relative w-full max-w-sm">
                    <ScanBarcode className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Escanear tubo, folio de orden o paciente..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-700 outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    />
                </div>

                <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                    {([
                        { id: 'todos', label: 'Todos' },
                        { id: 'pendiente', label: 'Por tomar' },
                        { id: 'tomada', label: 'Tomadas' },
                    ] as const).map((t) => (
                        <button
                            key={t.id}
                            onClick={() => setFilter(t.id)}
                            className={`relative z-10 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${filter === t.id
                                ? 'text-slate-900 dark:text-white'
                                : 'text-slate-500 dark:text-slate-400'
                                }`}
                        >
                            {filter === t.id && (
                                <motion.span
                                    layoutId="samples-filter-pill"
                                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                    className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm dark:bg-slate-900"
                                />
                            )}
                            {t.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tarjetas resumen */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { label: 'Muestras totales', value: counts.total, icon: TestTube2, iconCls: 'text-slate-400' },
                    { label: 'Por tomar', value: counts.pendiente, icon: Clock, iconCls: 'text-amber-500' },
                    { label: 'Tomadas', value: counts.tomada, icon: Link2, iconCls: 'text-sky-500' },
                    { label: 'En laboratorio', value: counts.enLab, icon: CheckCircle2, iconCls: 'text-emerald-500' },
                ].map((card) => {
                    const Icon = card.icon;
                    return (
                        <div
                            key={card.label}
                            className={`rounded-2xl border border-slate-200 bg-white px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                    {card.label}
                                </span>
                                <Icon className={`h-4 w-4 ${card.iconCls}`} />
                            </div>
                            <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">
                                {card.value}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Lista vinculada Muestra <-> Orden */}
            <div className="space-y-3">
                {filtered.map((s) => {
                    const st = STATUS_META[s.status];
                    return (
                        <div
                            key={s.sampleId}
                            className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`}
                        >
                            <div className="space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                                        {s.sampleId}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                        <Link2 className="h-3 w-3" />
                                        {s.orderId}
                                    </span>
                                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${st.cls}`}>
                                        <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                                        {st.label}
                                    </span>
                                </div>

                                <p className="text-sm font-bold text-slate-900 dark:text-white">
                                    {s.patient}{' '}
                                    <span className="text-xs font-normal text-slate-500">· {s.study}</span>
                                </p>

                                <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                    <span className="inline-flex items-center gap-1.5">
                                        <span className={`h-2.5 w-2.5 rounded-full ${s.dotColor}`} />
                                        {s.container}
                                    </span>
                                    <span>·</span>
                                    <span>Fecha: {s.takenDate}</span>
                                </p>
                            </div>

                            <div>
                                {s.status === 'en_lab' ? (
                                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200">
                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                        Lista
                                    </span>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => advanceSample(s)}
                                        className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:bg-sky-500"
                                    >
                                        Avanzar →
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Toast Undo */}
            <AnimatePresence>
                {undoState && (
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 16 }}
                        className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-xs text-white shadow-lg dark:bg-slate-800"
                    >
                        <span>{undoState.label}</span>
                        <button
                            type="button"
                            onClick={handleUndo}
                            className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 font-semibold hover:bg-white/25"
                        >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Deshacer
                        </button>
                        <button
                            type="button"
                            onClick={() => setUndoState(null)}
                            className="text-slate-400 hover:text-white"
                        >
                            Cerrar
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

