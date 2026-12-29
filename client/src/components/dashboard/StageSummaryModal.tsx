import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';

export type StageKey = 'recibida' | 'proceso' | 'maquila' | 'validar' | 'lista' | 'urgente';
type PeriodKey = 'actual' | 'pasado' | 'trimestre';

interface StageSummaryModalProps {
    stage: StageKey | null;
    onClose: () => void;
}

const STAGE_DATA: Record<
    StageKey,
    {
        title: string;
        targetRoute: string;
        targetLabel: string;
        accentCls: string;
        totals: Record<PeriodKey, { count: number; delta: string; breakdown: { label: string; value: number }[] }>;
        recent: { id: string; patient: string; study: string; date: string }[];
    }
> = {
    recibida: {
        title: 'Recibidas',
        targetRoute: '/app/ordenes',
        targetLabel: 'Ver en Órdenes',
        accentCls: 'bg-sky-600',
        totals: {
            actual: {
                count: 142,
                delta: '+12% vs mes anterior',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 78 },
                    { label: 'Urocultivos y Orina', value: 31 },
                    { label: 'Exudados', value: 19 },
                    { label: 'Coproparasitoscópico', value: 14 },
                ],
            },
            pasado: {
                count: 127,
                delta: '+4% vs mes previo',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 70 },
                    { label: 'Urocultivos y Orina', value: 28 },
                    { label: 'Exudados', value: 17 },
                    { label: 'Coproparasitoscópico', value: 12 },
                ],
            },
            trimestre: {
                count: 391,
                delta: 'Promedio 130 / mes',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 215 },
                    { label: 'Urocultivos y Orina', value: 86 },
                    { label: 'Exudados', value: 52 },
                    { label: 'Coproparasitoscópico', value: 38 },
                ],
            },
        },
        recent: [
            { id: '#ORD-2026-4805', patient: 'María Torres', study: 'PCR Cuantitativa', date: '29 Dic' },
            { id: '#ORD-2026-4801', patient: 'Diego Morales', study: 'Química Sanguínea (24)', date: '29 Dic' },
        ],
    },
    proceso: {
        title: 'En proceso',
        targetRoute: '/app/ordenes',
        targetLabel: 'Ver en Órdenes',
        accentCls: 'bg-sky-500',
        totals: {
            actual: {
                count: 84,
                delta: 'En análisis interno',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 49 },
                    { label: 'Urocultivos y Orina', value: 18 },
                    { label: 'Exudados', value: 11 },
                    { label: 'Coproparasitoscópico', value: 6 },
                ],
            },
            pasado: {
                count: 79,
                delta: '-6% vs mes actual',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 44 },
                    { label: 'Urocultivos y Orina', value: 19 },
                    { label: 'Exudados', value: 10 },
                    { label: 'Coproparasitoscópico', value: 6 },
                ],
            },
            trimestre: {
                count: 241,
                delta: 'Promedio 80 / mes',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 138 },
                    { label: 'Urocultivos y Orina', value: 54 },
                    { label: 'Exudados', value: 31 },
                    { label: 'Coproparasitoscópico', value: 18 },
                ],
            },
        },
        recent: [
            { id: '#ORD-2026-4880', patient: 'Julio Sánchez', study: 'Hemograma + VSG', date: '29 Dic' },
        ],
    },
    maquila: {
        title: 'En maquila',
        targetRoute: '/app/maquila',
        targetLabel: 'Ver en Maquila',
        accentCls: 'bg-amber-500',
        totals: {
            actual: {
                count: 37,
                delta: '26% derivadas',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 21 },
                    { label: 'Exudados', value: 8 },
                    { label: 'Urocultivos y Orina', value: 5 },
                    { label: 'Coproparasitoscópico', value: 3 },
                ],
            },
            pasado: {
                count: 33,
                delta: '+12% este mes',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 18 },
                    { label: 'Exudados', value: 7 },
                    { label: 'Urocultivos y Orina', value: 5 },
                    { label: 'Coproparasitoscópico', value: 3 },
                ],
            },
            trimestre: {
                count: 102,
                delta: 'Promedio 34 / mes',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 56 },
                    { label: 'Exudados', value: 22 },
                    { label: 'Urocultivos y Orina', value: 15 },
                    { label: 'Coproparasitoscópico', value: 9 },
                ],
            },
        },
        recent: [
            { id: '#ORD-2026-4806', patient: 'Roberto Bernardo', study: 'Perfil Lipídico, Glucosa', date: '29 Dic' },
        ],
    },
    validar: {
        title: 'Por validar',
        targetRoute: '/app/resultados',
        targetLabel: 'Ir a Resultados',
        accentCls: 'bg-sky-600',
        totals: {
            actual: {
                count: 29,
                delta: 'Requieren firma',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 15 },
                    { label: 'Urocultivos y Orina', value: 7 },
                    { label: 'Exudados', value: 4 },
                    { label: 'Coproparasitoscópico', value: 3 },
                ],
            },
            pasado: {
                count: 24,
                delta: '+5 vs mes pasado',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 12 },
                    { label: 'Urocultivos y Orina', value: 6 },
                    { label: 'Exudados', value: 4 },
                    { label: 'Coproparasitoscópico', value: 2 },
                ],
            },
            trimestre: {
                count: 81,
                delta: 'Promedio 27 / mes',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 42 },
                    { label: 'Urocultivos y Orina', value: 20 },
                    { label: 'Exudados', value: 11 },
                    { label: 'Coproparasitoscópico', value: 8 },
                ],
            },
        },
        recent: [
            { id: '#ORD-2026-4877', patient: 'Laura Sánchez', study: 'Urocultivo con Antibiograma', date: '29 Dic' },
        ],
    },
    lista: {
        title: 'Listas / Entregadas',
        targetRoute: '/app/resultados',
        targetLabel: 'Ir a Resultados',
        accentCls: 'bg-emerald-500',
        totals: {
            actual: {
                count: 218,
                delta: '94% a tiempo',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 124 },
                    { label: 'Urocultivos y Orina', value: 46 },
                    { label: 'Exudados', value: 29 },
                    { label: 'Coproparasitoscópico', value: 19 },
                ],
            },
            pasado: {
                count: 201,
                delta: '92% a tiempo',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 112 },
                    { label: 'Urocultivos y Orina', value: 44 },
                    { label: 'Exudados', value: 27 },
                    { label: 'Coproparasitoscópico', value: 18 },
                ],
            },
            trimestre: {
                count: 612,
                delta: 'Promedio 204 / mes',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 344 },
                    { label: 'Urocultivos y Orina', value: 132 },
                    { label: 'Exudados', value: 82 },
                    { label: 'Coproparasitoscópico', value: 54 },
                ],
            },
        },
        recent: [
            { id: '#ORD-2026-4819', patient: 'Sofía Méndez Ríos', study: 'Perfil Tiroideo Completo', date: '29 Dic' },
        ],
    },
    urgente: {
        title: 'Urgentes',
        targetRoute: '/app/ordenes',
        targetLabel: 'Ver en Órdenes',
        accentCls: 'bg-rose-500',
        totals: {
            actual: {
                count: 18,
                delta: 'Prioridad alta',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 10 },
                    { label: 'Urocultivos y Orina', value: 4 },
                    { label: 'Exudados', value: 3 },
                    { label: 'Coproparasitoscópico', value: 1 },
                ],
            },
            pasado: {
                count: 15,
                delta: '+3 vs mes pasado',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 8 },
                    { label: 'Urocultivos y Orina', value: 3 },
                    { label: 'Exudados', value: 3 },
                    { label: 'Coproparasitoscópico', value: 1 },
                ],
            },
            trimestre: {
                count: 48,
                delta: 'Promedio 16 / mes',
                breakdown: [
                    { label: 'Estudios Sanguíneos', value: 27 },
                    { label: 'Urocultivos y Orina', value: 10 },
                    { label: 'Exudados', value: 8 },
                    { label: 'Coproparasitoscópico', value: 3 },
                ],
            },
        },
        recent: [
            { id: '#ORD-2026-4805', patient: 'María Torres', study: 'PCR Cuantitativa', date: '29 Dic' },
        ],
    },
};

export function StageSummaryModal({ stage, onClose }: StageSummaryModalProps) {
    const navigate = useNavigate();
    const [period, setPeriod] = useState<PeriodKey>('actual');

    if (!stage) return null;
    const info = STAGE_DATA[stage];
    const current = info.totals[period];

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
            >
                <motion.div
                    initial={{ scale: 0.96, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.96, opacity: 0 }}
                    className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
                >
                    {/* Header */}
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                {info.title}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Resumen analítico y desglose por categoría.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>

                    {/* Selector de periodo */}
                    <div className="mt-4 inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                        {([
                            { id: 'actual', label: 'Este mes' },
                            { id: 'pasado', label: 'Mes pasado' },
                            { id: 'trimestre', label: 'Últimos 3 meses' },
                        ] as const).map((p) => (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => setPeriod(p.id)}
                                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${period === p.id
                                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                                        : 'text-slate-500 dark:text-slate-400'
                                    }`}
                            >
                                {p.label}
                            </button>
                        ))}
                    </div>

                    {/* Total principal */}
                    <div className="mt-4 flex items-baseline gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40">
                        <span className="text-3xl font-bold text-slate-900 dark:text-white">
                            {current.count}
                        </span>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {current.delta}
                        </span>
                    </div>

                    {/* Desglose por categoría */}
                    <div className="mt-4 space-y-2.5">
                        {current.breakdown.map((row) => {
                            const pct = Math.round((row.value / current.count) * 100);
                            return (
                                <div key={row.label} className="space-y-1">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="font-medium text-slate-700 dark:text-slate-300">
                                            {row.label}
                                        </span>
                                        <span className="text-slate-500 dark:text-slate-400">
                                            {row.value} ({pct}%)
                                        </span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                                        <div
                                            className={`h-full rounded-full ${info.accentCls}`}
                                            style={{ width: `${pct}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Folios recientes */}
                    <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                            Recientes en esta etapa
                        </p>
                        <div className="space-y-1.5">
                            {info.recent.map((r) => (
                                <div
                                    key={r.id}
                                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/50"
                                >
                                    <div>
                                        <span className="font-semibold text-slate-500">{r.id}</span>
                                        <span className="mx-1.5 text-slate-300">·</span>
                                        <span className="font-medium text-slate-900 dark:text-white">{r.patient}</span>
                                        <span className="ml-1.5 text-slate-500">{r.study}</span>
                                    </div>
                                    <span className="text-slate-400">{r.date}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-5 flex items-center justify-end gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                            Cerrar
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                onClose();
                                navigate(info.targetRoute);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:scale-[1.03] hover:bg-sky-700 active:scale-[0.97]"
                        >
                            {info.targetLabel}
                            <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
