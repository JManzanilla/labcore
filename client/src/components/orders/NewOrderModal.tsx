import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    X,
    User,
    Building2,
    AlertTriangle,
    ChevronDown,
    ChevronUp,
    Check,
    Search,
    Utensils,
    Sparkles,
    Droplets,
    Stethoscope,
} from 'lucide-react';

type OrderKind = 'paciente' | 'empresa';
type CompanyService = 'alimentos' | 'superficies' | 'agua' | 'clinico';

const STUDY_CATEGORIES = [
    {
        id: 'sanguineos',
        label: 'Estudios Sanguíneos',
        studies: [
            'Biometría Hemática Completa',
            'Química Sanguínea 6 Elementos',
            'Química Sanguínea 24 Elementos',
            'Perfil Lipídico',
            'Perfil Tiroideo Completo',
            'Perfil Hepático',
            'Perfil Prenatal',
            'Glucosa en ayuno',
            'Hemoglobina glucosilada (HbA1c)',
            'Urea',
            'Creatinina',
            'Ácido úrico',
            'Colesterol total',
            'Triglicéridos',
            'Colesterol HDL / LDL',
            'TSH',
            'T3 / T4 libre',
            'Antígeno Prostático Específico (PSA)',
            'Prueba de embarazo (hCG cuantitativa)',
            'PCR Cuantitativa',
            'Grupo sanguíneo y Rh',
            'Velocidad de Sedimentación Globular (VSG)',
            'Tiempos de coagulación (TP / TPT)',
            'Insulina basal',
            'Vitamina D',
            'Ferritina / Hierro sérico',
        ],
    },
    {
        id: 'exudados',
        label: 'Exudados y Pruebas Rápidas',
        studies: [
            'Exudado Faríngeo',
            'Exudado Vaginal',
            'Exudado Uretral',
            'Exudado Nasal',
            'Exudado Ótico',
            'Exudado Conjuntival',
            'Exudado de Herida',
            'Papanicolaou',
            'Prueba rápida Influenza A/B',
            'Prueba rápida COVID-19',
            'Prueba rápida Estreptococo',
            'Prueba rápida VIH / Sífilis (VDRL)',
            'Antidoping (3 / 5 / 6 elementos)',
        ],
    },
    {
        id: 'urocultivos',
        label: 'Urocultivos y Orina',
        studies: [
            'Examen General de Orina (EGO)',
            'Urocultivo con Antibiograma',
            'Microalbuminuria',
            'Depuración de creatinina en orina 24 h',
            'Proteínas en orina 24 h',
            'Prueba de embarazo en orina',
            'Electrolitos en orina',
        ],
    },
    {
        id: 'copro',
        label: 'Coproparasitoscópico y Heces',
        studies: [
            'Coproparasitoscópico Simple',
            'Coproparasitoscópico Seriado (3 muestras)',
            'Coprocultivo',
            'Sangre oculta en heces',
            'Citología de moco fecal',
            'Azúcares reductores en heces',
            'Rotavirus / Adenovirus en heces',
            'Antígeno de Helicobacter pylori en heces',
        ],
    },
];

const COMPANY_SERVICES: { id: CompanyService; label: string; desc: string; icon: typeof Utensils }[] = [
    { id: 'alimentos', label: 'Alimentos', desc: 'Listos para consumo, salsas, hielo', icon: Utensils },
    { id: 'superficies', label: 'Superficies', desc: 'Tablas, utensilios, manos de chef', icon: Sparkles },
    { id: 'agua', label: 'Agua', desc: 'Albercas, potable, cisternas', icon: Droplets },
    { id: 'clinico', label: 'Clínico personal', desc: 'Tarjeta de salud, exudado, copro', icon: Stethoscope },
];

interface NewOrderModalProps {
    open: boolean;
    onClose: () => void;
    onSubmit?: (summary: string) => void;
}

export function NewOrderModal({ open, onClose, onSubmit }: NewOrderModalProps) {
    const [kind, setKind] = useState<OrderKind>('paciente');

    // Paciente
    const [patientName, setPatientName] = useState('');
    const [doctor, setDoctor] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [urgent, setUrgent] = useState(false);
    const [studyQuery, setStudyQuery] = useState('');
    const [openCat, setOpenCat] = useState<string | null>(null);
    const [selectedStudies, setSelectedStudies] = useState<string[]>([]);

    // Empresa
    const [companyName, setCompanyName] = useState('');
    const [businessType, setBusinessType] = useState<'Hotel' | 'Restaurante' | 'Empresa de comida'>('Hotel');
    const [sampleDate, setSampleDate] = useState('');
    const [selectedServices, setSelectedServices] = useState<CompanyService[]>(['alimentos']);
    const [notes, setNotes] = useState('');

    const toggleStudy = (study: string) => {
        setSelectedStudies((prev) =>
            prev.includes(study) ? prev.filter((s) => s !== study) : [...prev, study]
        );
    };

    const toggleService = (srv: CompanyService) => {
        setSelectedServices((prev) =>
            prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
        );
    };

    const resetAndClose = () => {
        setPatientName('');
        setDoctor('');
        setDueDate('');
        setUrgent(false);
        setStudyQuery('');
        setOpenCat(null);
        setSelectedStudies([]);
        setCompanyName('');
        setSampleDate('');
        setSelectedServices(['alimentos']);
        setNotes('');
        onClose();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (kind === 'paciente') {
            if (!patientName.trim() || selectedStudies.length === 0) return;
            onSubmit?.(
                `Orden creada para ${patientName} (${selectedStudies.length} ${selectedStudies.length === 1 ? 'estudio' : 'estudios'})`
            );
        } else {
            if (!companyName.trim() || selectedServices.length === 0) return;
            const isFull = selectedServices.length === 4;
            onSubmit?.(
                `Servicio agendado para ${companyName}${isFull ? ' (Paquete completo)' : ''}`
            );
        }
        resetAndClose();
    };

    const q = studyQuery.trim().toLowerCase();
    const visibleCategories = STUDY_CATEGORIES.map((cat) => ({
        ...cat,
        studies: q
            ? cat.studies.filter((s) => s.toLowerCase().includes(q))
            : cat.studies,
    })).filter((cat) => cat.studies.length > 0);

    const isFullPackage = selectedServices.length === 4;

    return (
        <AnimatePresence>
            {open && (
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
                        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-800">
                            <div>
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                                    Nueva Orden
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Registra un paciente clínico o agenda un servicio para empresa.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={resetAndClose}
                                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        {/* Selector Paciente | Empresa */}
                        <div className="border-b border-slate-100 px-6 py-3 dark:border-slate-800">
                            <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                                {([
                                    { id: 'paciente', label: 'Paciente', icon: User },
                                    { id: 'empresa', label: 'Empresa', icon: Building2 },
                                ] as const).map((t) => {
                                    const Icon = t.icon;
                                    return (
                                        <button
                                            key={t.id}
                                            type="button"
                                            onClick={() => setKind(t.id)}
                                            className={`relative z-10 inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition ${kind === t.id
                                                    ? 'text-slate-900 dark:text-white'
                                                    : 'text-slate-500 dark:text-slate-400'
                                                }`}
                                        >
                                            {kind === t.id && (
                                                <motion.span
                                                    layoutId="new-order-kind-pill"
                                                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                                    className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm dark:bg-slate-900"
                                                />
                                            )}
                                            <Icon className="h-3.5 w-3.5" />
                                            {t.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Body */}
                        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
                            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                                {kind === 'paciente' ? (
                                    <>
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div>
                                                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                                    Nombre del paciente *
                                                </label>
                                                <input
                                                    required
                                                    value={patientName}
                                                    onChange={(e) => setPatientName(e.target.value)}
                                                    placeholder="Ej. María Torres López"
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                                    Médico (opcional)
                                                </label>
                                                <input
                                                    value={doctor}
                                                    onChange={(e) => setDoctor(e.target.value)}
                                                    placeholder="A quien corresponda"
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center justify-between gap-4">
                                            <div className="w-full sm:w-52">
                                                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                                    Fecha de entrega
                                                </label>
                                                <input
                                                    type="date"
                                                    value={dueDate}
                                                    onChange={(e) => setDueDate(e.target.value)}
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                                />
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => setUrgent((u) => !u)}
                                                className={`mt-4 inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${urgent
                                                        ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/15 dark:text-rose-200'
                                                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                                                    }`}
                                            >
                                                <AlertTriangle className="h-3.5 w-3.5" />
                                                {urgent ? 'Marcada como Urgente' : 'Marcar como Urgente'}
                                            </button>
                                        </div>

                                        {/* Buscador + Acordeón cerrado por defecto */}
                                        <div className="space-y-2.5">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                                                    Estudios y pruebas específicas *
                                                </span>
                                                <span className="text-[11px] text-slate-400">
                                                    {selectedStudies.length} seleccionados
                                                </span>
                                            </div>

                                            <div className="relative">
                                                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                                                <input
                                                    type="text"
                                                    value={studyQuery}
                                                    onChange={(e) => setStudyQuery(e.target.value)}
                                                    placeholder="Buscar prueba específica (ej. Ácido úrico, TSH, PSA)..."
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                                />
                                            </div>

                                            <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                                                {visibleCategories.length === 0 ? (
                                                    <p className="p-4 text-center text-xs text-slate-400">
                                                        No se encontraron pruebas para "{studyQuery}".
                                                    </p>
                                                ) : (
                                                    visibleCategories.map((cat) => {
                                                        const isOpen = Boolean(q) || openCat === cat.id;
                                                        const countInCat = cat.studies.filter((s) =>
                                                            selectedStudies.includes(s)
                                                        ).length;
                                                        return (
                                                            <div key={cat.id}>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setOpenCat(isOpen && !q ? null : cat.id)}
                                                                    className="flex w-full items-center justify-between bg-slate-50/70 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-slate-100/70 dark:bg-slate-800/40 dark:text-slate-200"
                                                                >
                                                                    <span>
                                                                        {cat.label}
                                                                        {countInCat > 0 && (
                                                                            <span className="ml-2 rounded-full bg-sky-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                                                                {countInCat}
                                                                            </span>
                                                                        )}
                                                                    </span>
                                                                    {isOpen ? (
                                                                        <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
                                                                    ) : (
                                                                        <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                                                                    )}
                                                                </button>

                                                                <AnimatePresence initial={false}>
                                                                    {isOpen && (
                                                                        <motion.div
                                                                            initial={{ height: 0, opacity: 0 }}
                                                                            animate={{ height: 'auto', opacity: 1 }}
                                                                            exit={{ height: 0, opacity: 0 }}
                                                                            className="overflow-hidden bg-white dark:bg-slate-900"
                                                                        >
                                                                            <div className="grid max-h-56 gap-1.5 overflow-y-auto p-3 sm:grid-cols-2">
                                                                                {cat.studies.map((study) => {
                                                                                    const checked = selectedStudies.includes(study);
                                                                                    return (
                                                                                        <button
                                                                                            key={study}
                                                                                            type="button"
                                                                                            onClick={() => toggleStudy(study)}
                                                                                            className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition ${checked
                                                                                                    ? 'border-sky-300 bg-sky-50 text-sky-800 dark:border-sky-500/40 dark:bg-sky-500/15 dark:text-sky-200'
                                                                                                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                                                                                                }`}
                                                                                        >
                                                                                            <span
                                                                                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${checked
                                                                                                        ? 'border-sky-600 bg-sky-600 text-white'
                                                                                                        : 'border-slate-300 dark:border-slate-600'
                                                                                                    }`}
                                                                                            >
                                                                                                {checked && <Check className="h-3 w-3" />}
                                                                                            </span>
                                                                                            <span className="truncate">{study}</span>
                                                                                        </button>
                                                                                    );
                                                                                })}
                                                                            </div>
                                                                        </motion.div>
                                                                    )}
                                                                </AnimatePresence>
                                                            </div>
                                                        );
                                                    })
                                                )}
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="grid gap-4 sm:grid-cols-3">
                                            <div className="sm:col-span-2">
                                                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                                    Empresa / Hotel / Restaurante *
                                                </label>
                                                <input
                                                    required
                                                    value={companyName}
                                                    onChange={(e) => setCompanyName(e.target.value)}
                                                    placeholder="Ej. Hotel Costa Azul"
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                                    Giro
                                                </label>
                                                <select
                                                    value={businessType}
                                                    onChange={(e) => setBusinessType(e.target.value as typeof businessType)}
                                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                                >
                                                    <option value="Hotel">Hotel</option>
                                                    <option value="Restaurante">Restaurante</option>
                                                    <option value="Empresa de comida">Empresa de comida</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="w-full sm:w-52">
                                            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                                Fecha de muestreo
                                            </label>
                                            <input
                                                type="date"
                                                value={sampleDate}
                                                onChange={(e) => setSampleDate(e.target.value)}
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                            />
                                        </div>

                                        <div>
                                            <div className="mb-2 flex items-center justify-between">
                                                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                                                    Servicios contratados *
                                                </span>
                                                {isFullPackage && (
                                                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                                                        Paquete completo
                                                    </span>
                                                )}
                                            </div>
                                            <div className="grid gap-2 sm:grid-cols-2">
                                                {COMPANY_SERVICES.map((srv) => {
                                                    const Icon = srv.icon;
                                                    const active = selectedServices.includes(srv.id);
                                                    return (
                                                        <button
                                                            key={srv.id}
                                                            type="button"
                                                            onClick={() => toggleService(srv.id)}
                                                            className={`flex items-start gap-3 rounded-xl border p-3 text-left transition ${active
                                                                    ? 'border-sky-300 bg-sky-50 dark:border-sky-500/40 dark:bg-sky-500/15'
                                                                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900'
                                                                }`}
                                                        >
                                                            <Icon
                                                                className={`mt-0.5 h-4 w-4 shrink-0 ${active ? 'text-sky-600 dark:text-sky-300' : 'text-slate-400'
                                                                    }`}
                                                            />
                                                            <div>
                                                                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                                                                    {srv.label}
                                                                </p>
                                                                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                                                                    {srv.desc}
                                                                </p>
                                                            </div>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                                Puntos de muestreo / observaciones
                                            </label>
                                            <textarea
                                                rows={2}
                                                value={notes}
                                                onChange={(e) => setNotes(e.target.value)}
                                                placeholder="Ej. Alberca principal, tabla fría, 12 empleados de cocina..."
                                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                            />
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Resumen tipo carrito + Footer */}
                            <div className="space-y-3 border-t border-slate-100 bg-slate-50/50 px-6 py-3.5 dark:border-slate-800 dark:bg-slate-900">
                                {kind === 'paciente' && selectedStudies.length > 0 && (
                                    <div className="flex max-h-16 flex-wrap gap-1.5 overflow-y-auto">
                                        {selectedStudies.map((study) => (
                                            <span
                                                key={study}
                                                className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[11px] font-medium text-sky-800 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200"
                                            >
                                                {study}
                                                <button
                                                    type="button"
                                                    onClick={() => toggleStudy(study)}
                                                    className="rounded-full p-0.5 hover:bg-sky-200/60 dark:hover:bg-sky-500/30"
                                                >
                                                    <X className="h-3 w-3" />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <div className="flex items-center justify-end gap-2">
                                    <button
                                        type="button"
                                        onClick={resetAndClose}
                                        className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        type="submit"
                                        className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-700"
                                    >
                                        {kind === 'paciente' ? 'Crear orden' : 'Agendar servicio'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
