import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Truck,
    Building2,
    Clock,
    CheckCircle2,
    AlertTriangle,
    ScanBarcode,
    RotateCcw,
    ThermometerSnowflake,
} from 'lucide-react';
import { BRAND_PRESETS, type BrandPreset } from '../../appearance';

type MaquilaStatus = 'por_recolectar' | 'en_ruta' | 'recibida';
type FilterMode = 'todos' | 'por_recolectar' | 'en_ruta';

interface MaquilaLot {
    id: string;
    labName: string;
    samplesCount: number;
    studies: string;
    conservation: string;
    maxTime: string;
    expiringSoon?: boolean;
    status: MaquilaStatus;
}

const INITIAL_LOTS: MaquilaLot[] = [
    {
        id: '#MAQ-2026-301',
        labName: 'Lab. Santa Clara (Centro)',
        samplesCount: 6,
        studies: 'Perfil Tiroideo, TSH, T4 Libre',
        conservation: 'Refrigerada (2–8 °C)',
        maxTime: 'Vence en 3 h',
        expiringSoon: true,
        status: 'por_recolectar',
    },
    {
        id: '#MAQ-2026-302',
        labName: 'Clínica del Sur',
        samplesCount: 4,
        studies: 'Urocultivo con Antibiograma',
        conservation: 'Refrigerada (2–8 °C)',
        maxTime: 'Estabilidad 18 h',
        status: 'en_ruta',
    },
    {
        id: '#MAQ-2026-303',
        labName: 'Unidad Médica Norte',
        samplesCount: 9,
        studies: 'Química Sanguínea (24), HbA1c',
        conservation: 'Temp. ambiente',
        maxTime: 'Estabilidad 24 h',
        status: 'por_recolectar',
    },
    {
        id: '#MAQ-2026-298',
        labName: 'Lab. San José',
        samplesCount: 3,
        studies: 'PCR Cuantitativa, Ferritina',
        conservation: 'Congelada (-20 °C)',
        maxTime: 'Recibida a tiempo',
        status: 'recibida',
    },
];

const STATUS_META: Record<MaquilaStatus, { label: string; dot: string; cls: string }> = {
    por_recolectar: {
        label: 'Por recolectar',
        dot: 'bg-amber-500',
        cls: 'border border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200',
    },
    en_ruta: {
        label: 'En ruta',
        dot: 'bg-sky-500',
        cls: 'border border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200',
    },
    recibida: {
        label: 'Recibida en lab',
        dot: 'bg-emerald-500',
        cls: 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200',
    },
};

export function MaquilaPage() {
    const { preset } = useOutletContext<{ preset: BrandPreset }>();
    const brand = BRAND_PRESETS[preset];

    const [lots, setLots] = useState<MaquilaLot[]>(INITIAL_LOTS);
    const [filter, setFilter] = useState<FilterMode>('todos');
    const [search, setSearch] = useState('');
    const [undoState, setUndoState] = useState<{
        id: string;
        prevStatus: MaquilaStatus;
        label: string;
    } | null>(null);

    const filtered = lots.filter((lot) => {
        const matchesFilter = filter === 'todos' ? true : lot.status === filter;
        const q = search.trim().toLowerCase();
        const matchesSearch =
            !q ||
            lot.id.toLowerCase().includes(q) ||
            lot.labName.toLowerCase().includes(q) ||
            lot.studies.toLowerCase().includes(q);
        return matchesFilter && matchesSearch;
    });

    const counts = {
        labs: lots.length,
        pendientes: lots.filter((l) => l.status === 'por_recolectar').length,
        enRuta: lots.filter((l) => l.status === 'en_ruta').length,
        porVencer: lots.filter((l) => l.expiringSoon && l.status !== 'recibida').length,
    };

    const advanceLot = (lot: MaquilaLot) => {
        if (lot.status === 'recibida') return;
        const order: MaquilaStatus[] = ['por_recolectar', 'en_ruta', 'recibida'];
        const nextStatus = order[Math.min(order.indexOf(lot.status) + 1, order.length - 1)];

        setUndoState({
            id: lot.id,
            prevStatus: lot.status,
            label: `${lot.id} movido a ${STATUS_META[nextStatus].label}`,
        });

        setLots((prev) =>
            prev.map((l) => (l.id === lot.id ? { ...l, status: nextStatus } : l))
        );
    };

    const handleUndo = () => {
        if (!undoState) return;
        setLots((prev) =>
            prev.map((l) =>
                l.id === undoState.id ? { ...l, status: undoState.prevStatus } : l
            )
        );
        setUndoState(null);
    };

    return (
        <div className="space-y-4">
            {/* Barra superior: lista para búsqueda o escaneo de código de barras */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                <div className="relative w-full max-w-sm">
                    <ScanBarcode className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Escanear código de barras o buscar folio..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-700 outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    />
                </div>

                <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                    {([
                        { id: 'todos', label: 'Todos' },
                        { id: 'por_recolectar', label: 'Por recolectar' },
                        { id: 'en_ruta', label: 'En ruta' },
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
                                    layoutId="maquila-filter-pill"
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
                    { label: 'Lotes / Labs aliados', value: counts.labs, icon: Building2, tone: 'text-slate-900 dark:text-white', iconCls: 'text-slate-400' },
                    { label: 'Por recolectar', value: counts.pendientes, icon: Clock, tone: 'text-slate-900 dark:text-white', iconCls: 'text-amber-500' },
                    { label: 'En ruta', value: counts.enRuta, icon: Truck, tone: 'text-slate-900 dark:text-white', iconCls: 'text-sky-500' },
                    { label: 'Por vencer', value: counts.porVencer, icon: AlertTriangle, tone: 'text-rose-600 dark:text-rose-400', iconCls: 'text-rose-500' },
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
                            <p className={`mt-1.5 text-2xl font-bold ${card.tone}`}>{card.value}</p>
                        </div>
                    );
                })}
            </div>

            {/* Lista de lotes por laboratorio aliado */}
            <div className="space-y-3">
                {filtered.map((lot) => {
                    const st = STATUS_META[lot.status];
                    return (
                        <div
                            key={lot.id}
                            className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`}
                        >
                            <div className="space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                        {lot.id}
                                    </span>
                                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${st.cls}`}>
                                        <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                                        {st.label}
                                    </span>
                                    {lot.expiringSoon && lot.status !== 'recibida' && (
                                        <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-200">
                                            <AlertTriangle className="h-3 w-3" />
                                            {lot.maxTime}
                                        </span>
                                    )}
                                </div>

                                <p className="text-sm font-bold text-slate-900 dark:text-white">
                                    {lot.labName}{' '}
                                    <span className="text-xs font-normal text-slate-500">
                                        · {lot.samplesCount} muestras
                                    </span>
                                </p>

                                <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                    <span>{lot.studies}</span>
                                    <span>·</span>
                                    <span className="inline-flex items-center gap-1">
                                        <ThermometerSnowflake className="h-3.5 w-3.5 text-slate-400" />
                                        {lot.conservation}
                                    </span>
                                    {!lot.expiringSoon && (
                                        <>
                                            <span>·</span>
                                            <span>{lot.maxTime}</span>
                                        </>
                                    )}
                                </p>
                            </div>

                            <div className="flex items-center gap-2">
                                {lot.status === 'recibida' ? (
                                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200">
                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                        Completada
                                    </span>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => advanceLot(lot)}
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
