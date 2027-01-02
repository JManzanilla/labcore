import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Inbox,
    Loader2,
    Truck,
    ClipboardCheck,
    CheckCircle2,
    AlertTriangle,
    FileText,
    Mail,
    Printer,
} from 'lucide-react';
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    PieChart,
    Pie,
    Cell,
} from 'recharts';
import {
    INCOME_SPLIT,
    MOCK_ORDERS,
    PIPELINE_STAGES,
    TOP_TESTS,
    type OrderStatus,
} from '../../data/mockData';
import { useOutletContext } from 'react-router-dom';
import { BRAND_PRESETS, type BrandPreset, type ThemeMode } from '../../appearance';
import { StageSummaryModal, type StageKey } from '../../components/dashboard/StageSummaryModal';

const STAGE_ICONS: Record<OrderStatus, React.ComponentType<{ className?: string }>> = {
    recibida: Inbox,
    proceso: Loader2,
    maquila: Truck,
    validar: ClipboardCheck,
    lista: CheckCircle2,
    urgente: AlertTriangle,
};

const STATUS_BADGES: Record<OrderStatus, { label: string; classes: string }> = {
    recibida: { label: 'Recibida', classes: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
    proceso: { label: 'En proceso', classes: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300' },
    maquila: { label: 'Maquila', classes: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300' },
    validar: { label: 'Por validar', classes: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300' },
    lista: { label: 'Listo', classes: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300' },
    urgente: { label: 'Urgente', classes: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300' },
};

export function DashboardPage() {
    const [selectedStage, setSelectedStage] = useState<OrderStatus | 'todas'>('todas');
    const { theme, preset } = useOutletContext<{ theme: ThemeMode; preset: BrandPreset }>();
    const [modalStage, setModalStage] = useState<StageKey | null>(null);
    const isDark = theme === 'dark';
    const brand = BRAND_PRESETS[preset];
    const brandColor = brand.swatch;

    const getBarColor = (total: number) => {
        if (total >= 150) return brandColor;                  // Alto (100%)
        if (total >= 80) return `${brandColor}75`;            // Medio (suave)
        return isDark ? '#475569' : '#cbd5e1';                // Bajo (gris neutro)
    };

    const getPieColor = (name: string) =>
        name === 'Laboratorio propio' ? brandColor : `${brandColor}55`;

    const filteredOrders =
        selectedStage === 'todas'
            ? MOCK_ORDERS
            : MOCK_ORDERS.filter((o) => o.status === selectedStage);

    return (
        <div className="space-y-6">
            {/* Etapas interactivas (filtran la tabla al hacer clic) */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
                {PIPELINE_STAGES.map((stage) => {
                    const Icon = STAGE_ICONS[stage.id];
                    const isUrgent = stage.id === 'urgente';
                    const isActive = selectedStage === stage.id;
                    return (
                        <motion.button
                            key={stage.id}
                            whileHover={{ y: -3 }}
                            onClick={() => {
                                setSelectedStage(isActive ? 'todas' : stage.id);
                                setModalStage(stage.id as StageKey);
                            }}
                            className={`rounded-2xl border p-4 text-left transition-all duration-200 hover:shadow-md ${isUrgent
                                ? 'border-rose-200 bg-rose-50/70 dark:border-rose-500/30 dark:bg-rose-500/10'
                                : `border-slate-200 bg-white ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`
                                } ${isActive ? 'ring-2 ring-sky-400' : ''}`}
                        >
                            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-sky-600 dark:bg-slate-800 dark:text-sky-400">
                                <Icon className={`h-4 w-4 ${isUrgent ? 'text-rose-600 dark:text-rose-400' : ''}`} />
                            </div>
                            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{stage.label}</p>
                            <p className={`mt-1 text-2xl font-bold ${isUrgent ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-white'}`}>
                                {stage.count}
                            </p>
                            <p className="mt-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">{stage.hint}</p>
                        </motion.button>
                    );
                })}
            </div>

            {/* Gráficas */}
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <h2 className="text-base font-semibold text-slate-900 dark:text-white">Análisis Más Frecuentes</h2>
                            <div className="mt-1 flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                                <span className="flex items-center gap-1">
                                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: brandColor }} /> Alto
                                </span>
                                <span className="flex items-center gap-1">
                                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: `${brandColor}75` }} /> Medio
                                </span>
                                <span className="flex items-center gap-1">
                                    <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600" /> Bajo
                                </span>
                            </div>
                        </div>
                        <span className="text-xs text-slate-500 dark:text-slate-400">Últimos 30 días</span>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={TOP_TESTS}>
                                <XAxis dataKey="name" tick={{ fontSize: 12, fill: isDark ? '#94a3b8' : '#64748b' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 12, fill: isDark ? '#94a3b8' : '#64748b' }} axisLine={false} tickLine={false} />
                                <Tooltip />
                                <Bar dataKey="total" radius={[8, 8, 0, 0]}>
                                    {TOP_TESTS.map((item) => (
                                        <Cell key={item.name} fill={getBarColor(item.total)} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                    <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">Ingresos vs Maquila</h2>
                    <div className="h-44">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={INCOME_SPLIT} innerRadius={50} outerRadius={72} dataKey="value" paddingAngle={3}>
                                    {INCOME_SPLIT.map((entry) => (
                                        <Cell key={entry.name} fill={getPieColor(entry.name)} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-2 space-y-2 text-sm">
                        {INCOME_SPLIT.map((entry) => (
                            <div key={entry.name} className="flex items-center justify-between">
                                <span className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                    <span
                                        className="h-2.5 w-2.5 rounded-full"
                                        style={{ backgroundColor: getPieColor(entry.name) }}
                                    />
                                    {entry.name}
                                </span>
                                <span className="font-semibold text-slate-900 dark:text-white">{entry.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tabla de órdenes recientes */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h2 className="text-base font-semibold text-slate-900 dark:text-white">Órdenes Recientes & Estatus</h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            {selectedStage === 'todas' ? 'Mostrando todas las órdenes' : `Filtrado por: ${STATUS_BADGES[selectedStage].label}`}
                        </p>
                    </div>
                    {selectedStage !== 'todas' && (
                        <button
                            onClick={() => setSelectedStage('todas')}
                            className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                        >
                            Ver todas
                        </button>
                    )}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                                <th className="pb-3">ID Orden</th>
                                <th className="pb-3">Paciente</th>
                                <th className="pb-3">Estudio / Panel</th>
                                <th className="pb-3">Médico</th>
                                <th className="pb-3">Estado</th>
                                <th className="pb-3">Tiempo</th>
                                <th className="pb-3 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {filteredOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                                    <td className="py-3 font-medium text-slate-700 dark:text-slate-300">{order.id}</td>
                                    <td className="py-3">
                                        <p className="font-medium text-slate-900 dark:text-white">{order.patient}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{order.age} años, {order.sex}</p>
                                    </td>
                                    <td className="py-3 text-slate-700 dark:text-slate-300">{order.study}</td>
                                    <td className="py-3 text-slate-600 dark:text-slate-400">{order.doctor}</td>
                                    <td className="py-3">
                                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_BADGES[order.status].classes}`}>
                                            {STATUS_BADGES[order.status].label}
                                        </span>
                                    </td>
                                    <td className="py-3 text-slate-600 dark:text-slate-400">{order.eta}</td>
                                    <td className="py-3">
                                        <div className="flex justify-end gap-1.5 text-slate-500">
                                            <button className="rounded-lg p-1.5 hover:bg-slate-100 hover:text-sky-600 dark:hover:bg-slate-800" title="Ver PDF">
                                                <FileText className="h-4 w-4" />
                                            </button>
                                            <button className="rounded-lg p-1.5 hover:bg-slate-100 hover:text-sky-600 dark:hover:bg-slate-800" title="Enviar por correo">
                                                <Mail className="h-4 w-4" />
                                            </button>
                                            <button className="rounded-lg p-1.5 hover:bg-slate-100 hover:text-sky-600 dark:hover:bg-slate-800" title="Imprimir">
                                                <Printer className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <StageSummaryModal
                stage={modalStage}
                onClose={() => setModalStage(null)}
            />
        </div>
    );
}
