import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Building2,
    Calendar,
    Droplets,
    Utensils,
    Sparkles,
    Stethoscope,
    CheckCircle2,
    AlertTriangle,
    FlaskConical,
    ChevronDown,
    ChevronUp,
    RotateCcw,
    Search,
} from 'lucide-react';
import { SamplingCalendarTab } from '../../components/microbiology/SamplingCalendarTab';


type ServiceType = 'alimentos' | 'superficies' | 'agua' | 'clinico';
type SampleStatus = 'programado' | 'proceso' | 'hallazgo' | 'certificado';
type FilterMode = 'todos' | 'completo' | 'servicio';

interface CompanySample {
    id: string;
    service: ServiceType;
    point: string;
    parameters: string;
    sampleDate: string;
    status: SampleStatus;
    note?: string;
}

interface CompanyAccount {
    id: string;
    name: string;
    businessType: 'Hotel' | 'Restaurante' | 'Empresa de comida';
    nextDate: string;
    services: ServiceType[];
    samples: CompanySample[];
}

const INITIAL_ACCOUNTS: CompanyAccount[] = [
    {
        id: 'EMP-01',
        name: 'Hotel Costa Azul',
        businessType: 'Hotel',
        nextDate: '29 Dic',
        services: ['alimentos', 'superficies', 'agua', 'clinico'],
        samples: [
            { id: '#MIC-104', service: 'agua', point: 'Alberca principal', parameters: 'Cloro, pH, Coliformes fecales', sampleDate: '29 Dic', status: 'hallazgo', note: 'Coliformes > límite' },
            { id: '#MIC-102', service: 'superficies', point: 'Manos de chef', parameters: 'Staphylococcus aureus', sampleDate: '27 Dic', status: 'certificado', note: 'Dentro de norma' },
            { id: '#MIC-108', service: 'alimentos', point: 'Buffet desayuno', parameters: 'Mesófilos, E. coli', sampleDate: '29 Dic', status: 'proceso' },
            { id: '#EMP-209', service: 'clinico', point: 'Personal de cocina (12)', parameters: 'Exudado, Copro, Biometría', sampleDate: '30 Dic', status: 'programado' },
        ],
    },
    {
        id: 'EMP-02',
        name: 'Restaurante La Palma',
        businessType: 'Restaurante',
        nextDate: '29 Dic',
        services: ['alimentos', 'superficies'],
        samples: [
            { id: '#MIC-105', service: 'alimentos', point: 'Ensalada César', parameters: 'Coliformes totales, E. coli', sampleDate: '29 Dic', status: 'proceso' },
            { id: '#MIC-107', service: 'superficies', point: 'Tabla de picar fría', parameters: 'Superficie inerte', sampleDate: '30 Dic', status: 'programado' },
        ],
    },
    {
        id: 'EMP-03',
        name: 'Comedores Industriales del Valle',
        businessType: 'Empresa de comida',
        nextDate: '30 Dic',
        services: ['alimentos', 'superficies', 'agua', 'clinico'],
        samples: [
            { id: '#MIC-110', service: 'alimentos', point: 'Comida emplatada turno A', parameters: 'Mesófilos, Coliformes', sampleDate: '30 Dic', status: 'programado' },
            { id: '#MIC-111', service: 'agua', point: 'Cisterna principal', parameters: 'Cloro residual, Coliformes', sampleDate: '28 Dic', status: 'certificado', note: 'Apto para consumo' },
            { id: '#MIC-112', service: 'superficies', point: 'Mesas de empaque', parameters: 'Organismos coliformes', sampleDate: '29 Dic', status: 'proceso' },
            { id: '#EMP-215', service: 'clinico', point: 'Tarjeta de salud (25 emp.)', parameters: 'Exudado, Copro', sampleDate: '30 Dic', status: 'programado' },
        ],
    },
    {
        id: 'EMP-04',
        name: 'Cafetería Central',
        businessType: 'Restaurante',
        nextDate: '26 Dic',
        services: ['alimentos'],
        samples: [
            { id: '#MIC-101', service: 'alimentos', point: 'Hielo purificado (barra)', parameters: 'Coliformes totales y fecales', sampleDate: '26 Dic', status: 'certificado', note: 'Apto para consumo' },
        ],
    },
];

const SERVICE_META: Record<ServiceType, { label: string; icon: typeof Utensils }> = {
    alimentos: { label: 'Alimentos', icon: Utensils },
    superficies: { label: 'Superficies', icon: Sparkles },
    agua: { label: 'Agua', icon: Droplets },
    clinico: { label: 'Clínico', icon: Stethoscope },
};

const STATUS_META: Record<SampleStatus, { label: string; dot: string; cls: string }> = {
    programado: {
        label: 'Programado',
        dot: 'bg-slate-400',
        cls: 'border border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
    },
    proceso: {
        label: 'En proceso',
        dot: 'bg-sky-500',
        cls: 'border border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200',
    },
    hallazgo: {
        label: 'Hallazgo',
        dot: 'bg-rose-500',
        cls: 'border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-200',
    },
    certificado: {
        label: 'Certificado',
        dot: 'bg-emerald-500',
        cls: 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200',
    },
};

function getCompanyStatus(samples: CompanySample[]): SampleStatus {
    if (samples.some((s) => s.status === 'hallazgo')) return 'hallazgo';
    if (samples.some((s) => s.status === 'proceso')) return 'proceso';
    if (samples.some((s) => s.status === 'programado')) return 'programado';
    return 'certificado';
}

export function MicrobiologyPage() {
    const navigate = useNavigate();
    const [view, setView] = useState<'empresas' | 'calendario'>('empresas');
    const [accounts, setAccounts] = useState<CompanyAccount[]>(INITIAL_ACCOUNTS);
    const [filter, setFilter] = useState<FilterMode>('todos');
    const [search, setSearch] = useState('');
    const [expandedId, setExpandedId] = useState<string | null>('EMP-01');
    const [undoState, setUndoState] = useState<{
        companyId: string;
        sampleId: string;
        prevStatus: SampleStatus;
        label: string;
    } | null>(null);

    const isFullPackage = (acc: CompanyAccount) => acc.services.length === 4;

    const filtered = accounts.filter((acc) => {
        const matchesFilter =
            filter === 'completo'
                ? isFullPackage(acc)
                : filter === 'servicio'
                    ? !isFullPackage(acc)
                    : true;
        const q = search.trim().toLowerCase();
        const matchesSearch =
            !q ||
            acc.name.toLowerCase().includes(q) ||
            acc.businessType.toLowerCase().includes(q) ||
            acc.samples.some(
                (s) =>
                    s.id.toLowerCase().includes(q) ||
                    s.point.toLowerCase().includes(q)
            );
        return matchesFilter && matchesSearch;
    });

    const allSamples = accounts.flatMap((a) => a.samples);
    const counts = {
        empresas: accounts.length,
        proceso: allSamples.filter((s) => s.status === 'proceso').length,
        hallazgo: allSamples.filter((s) => s.status === 'hallazgo').length,
        certificado: allSamples.filter((s) => s.status === 'certificado').length,
    };

    const advanceSample = (companyId: string, sample: CompanySample) => {
        if (sample.status === 'certificado') return;
        const order: SampleStatus[] = ['programado', 'proceso', 'certificado'];
        const nextStatus: SampleStatus =
            sample.status === 'hallazgo'
                ? 'certificado'
                : order[Math.min(order.indexOf(sample.status) + 1, order.length - 1)];

        setUndoState({
            companyId,
            sampleId: sample.id,
            prevStatus: sample.status,
            label: `${sample.id} movido a ${STATUS_META[nextStatus].label}`,
        });

        setAccounts((prev) =>
            prev.map((acc) =>
                acc.id !== companyId
                    ? acc
                    : {
                        ...acc,
                        samples: acc.samples.map((s) =>
                            s.id === sample.id ? { ...s, status: nextStatus } : s
                        ),
                    }
            )
        );
    };

    const handleUndo = () => {
        if (!undoState) return;
        setAccounts((prev) =>
            prev.map((acc) =>
                acc.id !== undoState.companyId
                    ? acc
                    : {
                        ...acc,
                        samples: acc.samples.map((s) =>
                            s.id === undoState.sampleId ? { ...s, status: undoState.prevStatus } : s
                        ),
                    }
            )
        );
        setUndoState(null);
    };

    return (
        <div className="space-y-4">
            {/* Barra superior idéntica a Órdenes */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                <div className="relative w-full max-w-xs">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar empresa, folio o punto..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-700 outline-none transition focus:border-slate-300 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    />
                </div>
                {/* Selector de vista */}
                <div className="mb-4 inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900">
                    <button
                        onClick={() => setView('empresas')}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${view === 'empresas'
                            ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                            : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                            }`}
                    >
                        Empresas
                    </button>
                    <button
                        onClick={() => setView('calendario')}
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${view === 'calendario'
                            ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                            : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                            }`}
                    >
                        Calendario de muestreos
                    </button>
                </div>

                {/* Contenido */}
                {view === 'calendario' ? (
                    <SamplingCalendarTab />
                ) : (
                    <>
                        {/* Aquí va tal cual lo que ya tenías de tarjetas por empresa y filtros */}
                    </>
                )}

                <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                    {([
                        { id: 'todos', label: 'Todos' },
                        { id: 'completo', label: 'Paquete completo' },
                        { id: 'servicio', label: 'Por servicio' },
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
                                    layoutId="company-filter-pill"
                                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                    className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm dark:bg-slate-900"
                                />
                            )}
                            {t.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tarjetas resumen sobrias */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { label: 'Empresas activas', value: counts.empresas, icon: Building2, tone: 'text-slate-900 dark:text-white', iconCls: 'text-slate-400' },
                    { label: 'Muestras en proceso', value: counts.proceso, icon: FlaskConical, tone: 'text-slate-900 dark:text-white', iconCls: 'text-sky-500' },
                    { label: 'Con hallazgo', value: counts.hallazgo, icon: AlertTriangle, tone: 'text-rose-600 dark:text-rose-400', iconCls: 'text-rose-500' },
                    { label: 'Certificados listos', value: counts.certificado, icon: CheckCircle2, tone: 'text-slate-900 dark:text-white', iconCls: 'text-emerald-500' },
                ].map((card) => {
                    const Icon = card.icon;
                    return (
                        <div
                            key={card.label}
                            className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900"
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

            {/* 1 tarjeta = 1 empresa */}
            <div className="space-y-3">
                {filtered.map((acc) => {
                    const isOpen = expandedId === acc.id;
                    const overallStatus = getCompanyStatus(acc.samples);
                    const st = STATUS_META[overallStatus];
                    const full = isFullPackage(acc);

                    return (
                        <div
                            key={acc.id}
                            className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                        >
                            <button
                                type="button"
                                onClick={() => setExpandedId(isOpen ? null : acc.id)}
                                className="flex w-full flex-wrap items-center justify-between gap-4 p-5 text-left transition hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                            >
                                <div className="space-y-2">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                                            {acc.name}
                                        </span>
                                        <span className="text-xs text-slate-400">· {acc.businessType}</span>
                                        {full && (
                                            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                                                Paquete completo
                                            </span>
                                        )}
                                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${st.cls}`}>
                                            {overallStatus === 'hallazgo' ? (
                                                <AlertTriangle className="h-3 w-3" />
                                            ) : (
                                                <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                                            )}
                                            {st.label}
                                        </span>
                                    </div>

                                    {/* Servicios en chips neutros limpios */}
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        {acc.services.map((srv) => {
                                            const meta = SERVICE_META[srv];
                                            const Icon = meta.icon;
                                            return (
                                                <span
                                                    key={srv}
                                                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                                >
                                                    <Icon className="h-3 w-3 text-slate-400" />
                                                    {meta.label}
                                                </span>
                                            );
                                        })}
                                        <span className="ml-1 inline-flex items-center gap-1 text-[11px] text-slate-400">
                                            <Calendar className="h-3 w-3" />
                                            Próx. toma: {acc.nextDate}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                    <span>
                                        {acc.samples.length} {acc.samples.length === 1 ? 'estudio' : 'estudios'}
                                    </span>
                                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                </div>
                            </button>

                            {/* Detalle desplegable */}
                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden border-t border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/30"
                                    >
                                        <div className="divide-y divide-slate-200/70 px-5 py-2 dark:divide-slate-800">
                                            {acc.samples.map((sample) => {
                                                const sMeta = STATUS_META[sample.status];
                                                const srvMeta = SERVICE_META[sample.service];
                                                return (
                                                    <div
                                                        key={sample.id}
                                                        className="flex flex-wrap items-center justify-between gap-3 py-3"
                                                    >
                                                        <div className="space-y-0.5">
                                                            <div className="flex flex-wrap items-center gap-2">
                                                                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                                                    {sample.id}
                                                                </span>
                                                                <span className="text-xs font-semibold text-slate-900 dark:text-white">
                                                                    {srvMeta.label}: {sample.point}
                                                                </span>
                                                                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${sMeta.cls}`}>
                                                                    <span className={`h-1.5 w-1.5 rounded-full ${sMeta.dot}`} />
                                                                    {sMeta.label}
                                                                </span>
                                                            </div>
                                                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                                                {sample.parameters} · Toma: {sample.sampleDate}
                                                                {sample.note ? ` · ${sample.note}` : ''}
                                                            </p>
                                                        </div>

                                                        {sample.status === 'certificado' ? (
                                                            <button
                                                                type="button"
                                                                onClick={() => navigate('/app/resultados?tipo=microbiologia')}
                                                                className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:bg-sky-500"

                                                            >
                                                                Ver resultados
                                                            </button>
                                                        ) : (
                                                            <button
                                                                type="button"
                                                                onClick={() => advanceSample(acc.id, sample)}
                                                                className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:bg-sky-500"
                                                            >
                                                                Avanzar →
                                                            </button>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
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
