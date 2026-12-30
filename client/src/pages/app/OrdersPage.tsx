import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    LayoutGrid,
    List,
    ArrowRight,
    Undo2,
    AlertTriangle,
} from 'lucide-react';
import { BRAND_PRESETS, type BrandPreset } from '../../appearance';
import { MOCK_ORDERS, type LabOrder, type OrderStatus } from '../../data/mockData';

const COLUMNS: { id: OrderStatus; label: string; dot: string; badge: string }[] = [
    {
        id: 'recibida',
        label: 'Recibidas',
        dot: 'bg-slate-400',
        badge: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100',
    },
    {
        id: 'proceso',
        label: 'En proceso',
        dot: 'bg-amber-500',
        badge: 'bg-amber-100 text-amber-800 dark:bg-amber-500/25 dark:text-amber-200',
    },
    {
        id: 'maquila',
        label: 'Maquila',
        dot: 'bg-amber-500',
        badge: 'bg-amber-100 text-amber-800 dark:bg-amber-500/25 dark:text-amber-200',
    },
    {
        id: 'validar',
        label: 'Por validar',
        dot: 'bg-sky-500',
        badge: 'bg-sky-100 text-sky-800 dark:bg-sky-500/25 dark:text-sky-200',
    },
    {
        id: 'lista',
        label: 'Listas',
        dot: 'bg-emerald-500',
        badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200',
    },
];

const STATUS_STYLES: Record<OrderStatus, { label: string; classes: string }> = {
    recibida: { label: 'Recibida', classes: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100' },
    proceso: { label: 'En proceso', classes: 'bg-amber-100 text-amber-800 dark:bg-amber-500/25 dark:text-amber-200' },
    maquila: { label: 'Maquila', classes: 'bg-amber-100 text-amber-800 dark:bg-amber-500/25 dark:text-amber-200' },
    validar: { label: 'Por validar', classes: 'bg-sky-100 text-sky-800 dark:bg-sky-500/25 dark:text-sky-200' },
    lista: { label: 'Lista', classes: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200' },
    urgente: { label: 'Urgente', classes: 'bg-rose-100 text-rose-700 dark:bg-rose-500/25 dark:text-rose-200' },
};

const NEXT_STAGE: Partial<Record<OrderStatus, OrderStatus>> = {
    recibida: 'proceso',
    proceso: 'maquila',
    maquila: 'validar',
    validar: 'lista',
    urgente: 'proceso',
};

export function OrdersPage() {
    const { preset } = useOutletContext<{ preset: BrandPreset }>();
    const brand = BRAND_PRESETS[preset];

    const [orders, setOrders] = useState<LabOrder[]>(MOCK_ORDERS);
    const [view, setView] = useState<'kanban' | 'tabla'>('kanban');
    const [query, setQuery] = useState('');
    const [lastMove, setLastMove] = useState<{ id: string; prevStatus: OrderStatus } | null>(null);

    const filtered = orders.filter(
        (o) =>
            o.patient.toLowerCase().includes(query.toLowerCase()) ||
            o.id.toLowerCase().includes(query.toLowerCase()) ||
            o.study.toLowerCase().includes(query.toLowerCase())
    );

    const advanceOrder = (id: string) => {
        const current = orders.find((o) => o.id === id);
        if (!current) return;
        const next = NEXT_STAGE[current.status];
        if (!next) return;

        setLastMove({ id, prevStatus: current.status });
        setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: next } : o)));
    };

    const undoMove = () => {
        if (!lastMove) return;
        setOrders((prev) =>
            prev.map((o) => (o.id === lastMove.id ? { ...o, status: lastMove.prevStatus } : o))
        );
        setLastMove(null);
    };

    return (
        <div className="space-y-5">
            {/* Barra de controles */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="relative w-full sm:w-72">
                    <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Buscar folio, paciente o estudio..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                </div>

                {/* Pestañas animadas Kanban / Tabla */}
                <div className="relative flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                    {([
                        { id: 'kanban', label: 'Tablero', icon: LayoutGrid },
                        { id: 'tabla', label: 'Tabla', icon: List },
                    ] as const).map(({ id, label, icon: Icon }) => (
                        <button
                            key={id}
                            onClick={() => setView(id)}
                            className={`relative z-10 flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${view === id ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
                                }`}
                        >
                            {view === id && (
                                <motion.span
                                    layoutId="orders-view-pill"
                                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                    className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm dark:bg-slate-900"
                                />
                            )}
                            <Icon className="h-3.5 w-3.5" /> {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Vista Tablero (Kanban) */}
            {view === 'kanban' ? (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
                    {COLUMNS.map((col) => {
                        const items = filtered.filter(
                            (o) => o.status === col.id || (col.id === 'recibida' && o.status === 'urgente')
                        );
                        return (
                            <div
                                key={col.id}
                                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/60"
                            >
                                <div className="flex flex-wrap items-center justify-between px-1.5">
                                    <span className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                                        <span className={`h-2 w-2 rounded-full ${col.dot}`} />
                                        {col.label}
                                    </span>
                                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${col.badge}`}>
                                        {items.length}
                                    </span>
                                </div>

                                {items.map((order) => (
                                    <motion.div
                                        key={order.id}
                                        layout
                                        whileHover={{ y: -2 }}
                                        className={`rounded-xl border bg-white p-3.5 shadow-sm transition-all duration-200 hover:shadow-md dark:bg-slate-900 ${order.status === 'urgente'
                                            ? 'border-rose-300 dark:border-rose-500/40'
                                            : `border-slate-200 ${brand.cardHover} dark:border-slate-800`
                                            }`}
                                    >
                                        <div className="flex flex-col gap-1">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="whitespace-nowrap text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                                    {order.id}
                                                </span>
                                                {order.status === 'urgente' && (
                                                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-semibold text-rose-700 dark:bg-rose-500/25 dark:text-rose-200">
                                                        <AlertTriangle className="h-3 w-3" /> Urgente
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">{order.patient}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{order.study}</p>

                                        {NEXT_STAGE[order.status] && (
                                            <button
                                                onClick={() => advanceOrder(order.id)}
                                                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 py-1.5 text-xs font-medium text-slate-700 transition hover:border-sky-500 hover:bg-sky-600 hover:text-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:bg-sky-500 dark:hover:text-white"
                                            >
                                                Avanzar <ArrowRight className="h-3 w-3" />
                                            </button>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        );
                    })}
                </div>
            ) : (
                /* Vista Tabla */
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                                <th className="pb-3">Folio</th>
                                <th className="pb-3">Paciente</th>
                                <th className="pb-3">Estudio</th>
                                <th className="pb-3">Origen</th>
                                <th className="pb-3">Estado</th>
                                <th className="pb-3 text-right">Acción</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {filtered.map((order) => (
                                <tr key={order.id}>
                                    <td className="py-3 font-medium">{order.id}</td>
                                    <td className="py-3 font-medium text-slate-900 dark:text-white">{order.patient}</td>
                                    <td className="py-3 text-slate-600 dark:text-slate-300">{order.study}</td>
                                    <td className="py-3 text-slate-500 dark:text-slate-400">{order.origin}</td>
                                    <td className="py-3">
                                        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[order.status].classes}`}>
                                            {STATUS_STYLES[order.status].label}
                                        </span>
                                    </td>
                                    <td className="py-3 text-right">
                                        {NEXT_STAGE[order.status] && (
                                            <button
                                                onClick={() => advanceOrder(order.id)}
                                                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-sky-600 hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-sky-500 dark:hover:text-white"
                                            >
                                                Avanzar →
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Notificación Undo */}
            <AnimatePresence>
                {lastMove && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg dark:bg-white dark:text-slate-900"
                    >
                        <span>Orden {lastMove.id} actualizada.</span>
                        <button
                            onClick={undoMove}
                            className="flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 font-semibold hover:bg-white/25 dark:bg-slate-900/10"
                        >
                            <Undo2 className="h-3.5 w-3.5" /> Deshacer
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
