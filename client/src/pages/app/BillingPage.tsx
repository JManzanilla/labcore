import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    DollarSign,
    Clock,
    FileCheck2,
    TrendingUp,
    RotateCcw,
    AlertTriangle,
    FlaskConical,
    Truck,
    Building2,
} from 'lucide-react';
import { BRAND_PRESETS, type BrandPreset } from '../../appearance';
import { PriceCatalogTab } from '../../components/billing/PriceCatalogTab';


type BillingStatus = 'por_cobrar' | 'pagado' | 'facturado';
type FilterMode = 'todos' | 'por_cobrar' | 'pagado';
type MainTab = 'cobros' | 'rentabilidad' | 'precios';


interface BillingItem {
    id: string;
    orderId: string;
    client: string;
    type: 'Clínico' | 'Microbiología' | 'Maquila';
    concept: string;
    amount: number;
    method: 'Efectivo' | 'Tarjeta' | 'Transferencia' | 'Pendiente';
    rfc?: string;
    date: string;
    status: BillingStatus;
}

const INITIAL_ITEMS: BillingItem[] = [
    {
        id: 'FAC-4819',
        orderId: '#ORD-2026-4819',
        client: 'Sofía Méndez Ríos',
        type: 'Clínico',
        concept: 'Biometría Hemática + Química Sanguínea (6)',
        amount: 680,
        method: 'Tarjeta',
        date: '29 Dic',
        status: 'pagado',
    },
    {
        id: 'FAC-EMP-01',
        orderId: '#EMP-01',
        client: 'Hotel Costa Azul',
        type: 'Microbiología',
        concept: 'Paquete completo (Alimentos, Superficies, Agua, Clínico)',
        amount: 6500,
        method: 'Pendiente',
        rfc: 'HCA180412AB3',
        date: '29 Dic',
        status: 'por_cobrar',
    },
    {
        id: 'FAC-4806',
        orderId: '#ORD-2026-4806',
        client: 'Roberto Bernardo',
        type: 'Maquila',
        concept: 'Perfil Lipídico + Glucosa (derivado)',
        amount: 520,
        method: 'Efectivo',
        date: '28 Dic',
        status: 'pagado',
    },
    {
        id: 'FAC-EMP-03',
        orderId: '#EMP-03',
        client: 'Comedores Industriales del Valle',
        type: 'Microbiología',
        concept: 'Muestreo mensual + Tarjeta de salud (25 emp.)',
        amount: 8900,
        method: 'Transferencia',
        rfc: 'CIV150223MN1',
        date: '26 Dic',
        status: 'facturado',
    },
];

const REVENUE_BY_LINE = [
    { label: 'Estudios Sanguíneos (Clínico)', income: 48200, cost: 11400, waste: 950 },
    { label: 'Exudados y Pruebas Rápidas', income: 16800, cost: 4200, waste: 480 },
    { label: 'Urocultivos y Orina', income: 19500, cost: 4900, waste: 320 },
    { label: 'Coproparasitoscópico y Heces', income: 8900, cost: 1850, waste: 190 },
    { label: 'Microbiología B2B (Empresas)', income: 32400, cost: 7800, waste: 640 },
    { label: 'Maquila / Derivaciones', income: 21000, cost: 13650, waste: 0 },
];

const STATUS_META: Record<BillingStatus, { label: string; dot: string; cls: string }> = {
    por_cobrar: {
        label: 'Por cobrar',
        dot: 'bg-amber-500',
        cls: 'border border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200',
    },
    pagado: {
        label: 'Pagado',
        dot: 'bg-sky-500',
        cls: 'border border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200',
    },
    facturado: {
        label: 'Facturado (CFDI)',
        dot: 'bg-emerald-500',
        cls: 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200',
    },
};

const mxn = (n: number) =>
    n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });

export function BillingPage() {
    const { preset } = useOutletContext<{ preset: BrandPreset }>();
    const brand = BRAND_PRESETS[preset];

    const [mainTab, setMainTab] = useState<MainTab>('cobros');
    const [items, setItems] = useState<BillingItem[]>(INITIAL_ITEMS);
    const [filter, setFilter] = useState<FilterMode>('todos');
    const [search, setSearch] = useState('');
    const [undoState, setUndoState] = useState<{
        id: string;
        prevStatus: BillingStatus;
        prevMethod: BillingItem['method'];
        label: string;
    } | null>(null);

    const filtered = items.filter((item) => {
        const matchesFilter =
            filter === 'todos'
                ? true
                : filter === 'por_cobrar'
                    ? item.status === 'por_cobrar'
                    : item.status !== 'por_cobrar';
        const q = search.trim().toLowerCase();
        const matchesSearch =
            !q ||
            item.id.toLowerCase().includes(q) ||
            item.orderId.toLowerCase().includes(q) ||
            item.client.toLowerCase().includes(q) ||
            (item.rfc?.toLowerCase().includes(q) ?? false);
        return matchesFilter && matchesSearch;
    });

    const advanceBilling = (item: BillingItem) => {
        if (item.status === 'facturado') return;
        const nextStatus: BillingStatus =
            item.status === 'por_cobrar' ? 'pagado' : 'facturado';

        setUndoState({
            id: item.id,
            prevStatus: item.status,
            prevMethod: item.method,
            label: `${item.id} actualizado a ${STATUS_META[nextStatus].label}`,
        });

        setItems((prev) =>
            prev.map((i) =>
                i.id === item.id
                    ? {
                        ...i,
                        status: nextStatus,
                        method: i.method === 'Pendiente' ? 'Efectivo' : i.method,
                    }
                    : i
            )
        );
    };

    const handleUndo = () => {
        if (!undoState) return;
        setItems((prev) =>
            prev.map((i) =>
                i.id === undoState.id
                    ? { ...i, status: undoState.prevStatus, method: undoState.prevMethod }
                    : i
            )
        );
        setUndoState(null);
    };

    const totalIncome = REVENUE_BY_LINE.reduce((s, r) => s + r.income, 0);
    const totalCost = REVENUE_BY_LINE.reduce((s, r) => s + r.cost, 0);
    const totalWaste = REVENUE_BY_LINE.reduce((s, r) => s + r.waste, 0);
    const netProfit = totalIncome - totalCost - totalWaste;
    const marginPct = Math.round((netProfit / totalIncome) * 100);

    return (
        <div className="space-y-4">
            {/* Barra superior */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                    {([
                        { id: 'cobros', label: 'Cobros y Facturas' },
                        { id: 'rentabilidad', label: 'Rentabilidad y Gastos' },
                        { id: 'precios', label: 'Catálogo y Precios' },
                    ] as const).map((t) => (

                        <button
                            key={t.id}
                            onClick={() => setMainTab(t.id)}
                            className={`relative z-10 rounded-lg px-4 py-1.5 text-xs font-semibold transition ${mainTab === t.id
                                ? 'text-slate-900 dark:text-white'
                                : 'text-slate-500 dark:text-slate-400'
                                }`}
                        >
                            {mainTab === t.id && (
                                <motion.span
                                    layoutId="billing-main-pill"
                                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                    className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm dark:bg-slate-900"
                                />
                            )}
                            {t.label}
                        </button>
                    ))}
                </div>

                {mainTab === 'cobros' && (
                    <div className="flex flex-wrap items-center gap-2">
                        <div className="relative w-64">
                            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Buscar folio, cliente o RFC..."
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                            />
                        </div>

                        <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                            {([
                                { id: 'todos', label: 'Todos' },
                                { id: 'por_cobrar', label: 'Por cobrar' },
                                { id: 'pagado', label: 'Pagados' },
                            ] as const).map((f) => (
                                <button
                                    key={f.id}
                                    onClick={() => setFilter(f.id)}
                                    className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${filter === f.id
                                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                                        : 'text-slate-500 dark:text-slate-400'
                                        }`}
                                >
                                    {f.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* PESTAÑA 1: COBROS Y FACTURAS */}
            {mainTab === 'cobros' && (
                <>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { label: 'Ingresos del mes', value: mxn(totalIncome), icon: DollarSign, iconCls: 'text-emerald-500' },
                            {
                                label: 'Por cobrar',
                                value: mxn(items.filter((i) => i.status === 'por_cobrar').reduce((s, i) => s + i.amount, 0)),
                                icon: Clock,
                                iconCls: 'text-amber-500',
                            },
                            {
                                label: 'Facturados (CFDI)',
                                value: items.filter((i) => i.status === 'facturado').length,
                                icon: FileCheck2,
                                iconCls: 'text-sky-500',
                            },
                            { label: 'Margen estimado', value: `${marginPct}%`, icon: TrendingUp, iconCls: 'text-sky-500' },
                        ].map((card) => {
                            const Icon = card.icon;
                            return (
                                <div
                                    key={card.label}
                                    className={`rounded-2xl border border-slate-200 bg-white px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{card.label}</span>
                                        <Icon className={`h-4 w-4 ${card.iconCls}`} />
                                    </div>
                                    <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">{card.value}</p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="space-y-3">
                        {filtered.map((item) => {
                            const st = STATUS_META[item.status];
                            return (
                                <div
                                    key={item.id}
                                    className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`}
                                >
                                    <div className="space-y-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-xs font-semibold text-slate-500">{item.orderId}</span>
                                            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                                {item.type}
                                            </span>
                                            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${st.cls}`}>
                                                <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                                                {st.label}
                                            </span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">
                                            {item.client}{' '}
                                            <span className="text-xs font-normal text-slate-500">· {item.concept}</span>
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            Pago: {item.method} · Fecha: {item.date}
                                            {item.rfc ? ` · RFC: ${item.rfc}` : ''}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className="text-base font-bold text-slate-900 dark:text-white">
                                            {mxn(item.amount)}
                                        </span>
                                        {item.status !== 'facturado' && (
                                            <button
                                                type="button"
                                                onClick={() => advanceBilling(item)}
                                                className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:bg-sky-500"
                                            >
                                                {item.status === 'por_cobrar' ? 'Cobrar →' : 'Facturar →'}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </>
            )}
            {mainTab === 'precios' && <PriceCatalogTab />}


            {/* PESTAÑA 2: RENTABILIDAD, INSUMOS Y MERMA */}
            {
                mainTab === 'rentabilidad' && (
                    <div className="space-y-4">
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                { label: 'Ingresos totales', value: mxn(totalIncome), icon: DollarSign, iconCls: 'text-slate-400' },
                                { label: 'Insumos y maquila', value: mxn(totalCost), icon: FlaskConical, iconCls: 'text-amber-500' },
                                { label: 'Merma estimada', value: mxn(totalWaste), icon: AlertTriangle, iconCls: 'text-rose-500' },
                                { label: `Ganancia neta (${marginPct}%)`, value: mxn(netProfit), icon: TrendingUp, iconCls: 'text-emerald-500' },
                            ].map((card) => {
                                const Icon = card.icon;
                                return (
                                    <div
                                        key={card.label}
                                        className={`rounded-2xl border border-slate-200 bg-white px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{card.label}</span>
                                            <Icon className={`h-4 w-4 ${card.iconCls}`} />
                                        </div>
                                        <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">{card.value}</p>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                            <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
                                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                                    Desglose por área y tipo de estudio
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Estimación de referencia (en Fase 2 se conectará al consumo real de inventario).
                                </p>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs">
                                    <thead>
                                        <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/40">
                                            <th className="px-5 py-3 font-semibold">Área / Estudio</th>
                                            <th className="px-5 py-3 text-right font-semibold">Ingreso</th>
                                            <th className="px-5 py-3 text-right font-semibold">Insumos / Costo</th>
                                            <th className="px-5 py-3 text-right font-semibold">Merma</th>
                                            <th className="px-5 py-3 text-right font-semibold">Ganancia</th>
                                            <th className="px-5 py-3 text-right font-semibold">Margen</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                        {REVENUE_BY_LINE.map((row) => {
                                            const profit = row.income - row.cost - row.waste;
                                            const pct = Math.round((profit / row.income) * 100);
                                            return (
                                                <tr key={row.label} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                                                    <td className="px-5 py-3.5 font-semibold text-slate-900 dark:text-white">
                                                        <span className="inline-flex items-center gap-2">
                                                            {row.label.includes('Maquila') ? (
                                                                <Truck className="h-3.5 w-3.5 text-amber-500" />
                                                            ) : row.label.includes('Microbiología') ? (
                                                                <Building2 className="h-3.5 w-3.5 text-sky-500" />
                                                            ) : (
                                                                <FlaskConical className="h-3.5 w-3.5 text-slate-400" />
                                                            )}
                                                            {row.label}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-3.5 text-right font-medium text-slate-700 dark:text-slate-300">{mxn(row.income)}</td>
                                                    <td className="px-5 py-3.5 text-right text-slate-500">{mxn(row.cost)}</td>
                                                    <td className="px-5 py-3.5 text-right text-rose-600 dark:text-rose-400">{mxn(row.waste)}</td>
                                                    <td className="px-5 py-3.5 text-right font-bold text-emerald-700 dark:text-emerald-400">{mxn(profit)}</td>
                                                    <td className="px-5 py-3.5 text-right">
                                                        <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                                                            {pct}%
                                                        </span>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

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
