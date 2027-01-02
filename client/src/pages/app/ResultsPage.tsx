import { useState } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Mail, Printer, CheckCircle2, AlertTriangle, X, Building2 } from 'lucide-react';
import { BRAND_PRESETS, type BrandPreset } from '../../appearance';
import type { ResultTemplateType } from '../../data/studyCatalog';
import {
    PrintReportPreviewModal,
    type PrintableOrder,
    type PrintableResultRow,
} from '../../components/results/PrintReportPreviewModal';

interface ResultOrder {
    id: string;
    patient: string;
    study: string;
    template: ResultTemplateType;
    dueDate: string;
    status: 'por_validar' | 'listo' | 'sin_recoger' | 'entregado';
}

interface MicroResult {
    id: string;
    company: string;
    service: 'Alimentos' | 'Superficies' | 'Agua';
    point: string;
    parameters: string;
    sampleDate: string;
    status: 'certificado' | 'hallazgo';
    note: string;
}

const INITIAL_RESULTS: ResultOrder[] = [
    { id: '#ORD-2026-4819', patient: 'Sofía Méndez Ríos', study: 'Biometría Hemática Completa', template: 'numerico', dueDate: '29 Dic', status: 'por_validar' },
    { id: '#ORD-2026-4877', patient: 'Laura Sánchez', study: 'Urocultivo con Antibiograma', template: 'cultivo', dueDate: '29 Dic', status: 'por_validar' },
    { id: '#ORD-2026-4882', patient: 'Diego Morales', study: 'Coproparasitoscópico Simple', template: 'cualitativo', dueDate: '27 Dic', status: 'sin_recoger' },
];

const MICRO_RESULTS: MicroResult[] = [
    {
        id: '#MIC-102',
        company: 'Hotel Costa Azul',
        service: 'Superficies',
        point: 'Manos de chef en turno matutino',
        parameters: 'Staphylococcus aureus',
        sampleDate: '27 Dic',
        status: 'certificado',
        note: 'Dentro de norma NOM-251',
    },
    {
        id: '#MIC-104',
        company: 'Hotel Costa Azul',
        service: 'Agua',
        point: 'Alberca principal (zona honda)',
        parameters: 'Cloro libre, pH, Coliformes fecales',
        sampleDate: '29 Dic',
        status: 'hallazgo',
        note: 'Coliformes fecales por encima del límite permitido',
    },
    {
        id: '#MIC-101',
        company: 'Cafetería Central',
        service: 'Alimentos',
        point: 'Hielo purificado (máquina barra)',
        parameters: 'Coliformes totales y fecales',
        sampleDate: '26 Dic',
        status: 'certificado',
        note: 'Apto para consumo',
    },
];

const NUMERIC_ROWS = [
    { param: 'Glucosa en ayuno', unit: 'mg/dL', min: 70, max: 100, defaultValue: '92' },
    { param: 'Hemoglobina', unit: 'g/dL', min: 12, max: 16, defaultValue: '11.2' },
    { param: 'Leucocitos', unit: 'x10³/µL', min: 4.5, max: 11, defaultValue: '7.4' },
    { param: 'Plaquetas', unit: 'x10³/µL', min: 150, max: 450, defaultValue: '245' },
];

const ANTIBIOTICS = ['Amoxicilina', 'Ciprofloxacino', 'Nitrofurantoína', 'Ceftriaxona'];

export function ResultsPage() {
    const { preset, labName, logoUrl } = useOutletContext<{
        preset: BrandPreset;
        labName: string;
        logoUrl: string | null;
    }>();
    const brand = BRAND_PRESETS[preset];
    const [searchParams, setSearchParams] = useSearchParams();

    const area: 'clinicos' | 'microbiologia' =
        searchParams.get('tipo') === 'microbiologia' ? 'microbiologia' : 'clinicos';

    const setArea = (next: 'clinicos' | 'microbiologia') => {
        if (next === 'microbiologia') {
            setSearchParams({ tipo: 'microbiologia' });
        } else {
            setSearchParams({});
        }
    };

    const [tab, setTab] = useState<'por_validar' | 'listos'>('por_validar');
    const [results, setResults] = useState<ResultOrder[]>(INITIAL_RESULTS);
    const [selectedId, setSelectedId] = useState<string>(INITIAL_RESULTS[0].id);
    const [showConfirm, setShowConfirm] = useState(false);
    const [previewOrder, setPreviewOrder] = useState<PrintableOrder | null>(null);
    const [emailSentId, setEmailSentId] = useState<string | null>(null);

    const [numericValues, setNumericValues] = useState<Record<string, string>>(
        Object.fromEntries(NUMERIC_ROWS.map((r) => [r.param, r.defaultValue]))
    );
    const [sensitivity, setSensitivity] = useState<Record<string, 'S' | 'I' | 'R'>>({
        Amoxicilina: 'R',
        Ciprofloxacino: 'S',
        Nitrofurantoína: 'S',
        Ceftriaxona: 'S',
    });

    const pendingList = results.filter((r) => r.status === 'por_validar');
    const readyList = results.filter((r) => r.status !== 'por_validar');
    const selected = pendingList.find((r) => r.id === selectedId) ?? pendingList[0] ?? null;

    const handleSendEmail = (id: string) => {
        setEmailSentId(id);
        setTimeout(() => setEmailSentId(null), 3000);
    };

    const getFlag = (val: string, min: number, max: number) => {
        const num = Number(val);
        if (Number.isNaN(num) || val === '') return null;
        if (num < min) return { label: 'Bajo' as const, cls: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200' };
        if (num > max) return { label: 'Alto' as const, cls: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200' };
        return { label: 'Normal' as const, cls: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200' };
    };

    const buildPrintableOrder = (item: ResultOrder): PrintableOrder => {
        let rows: PrintableResultRow[] = [];
        let category = 'Estudios Sanguíneos';

        if (item.template === 'numerico') {
            category = 'Estudios Sanguíneos';
            rows = NUMERIC_ROWS.map((row) => {
                const value = numericValues[row.param] ?? row.defaultValue;
                const flag = getFlag(value, row.min, row.max);
                return {
                    parameter: row.param,
                    value,
                    unit: row.unit,
                    referenceRange: `${row.min} – ${row.max} ${row.unit}`,
                    status: flag?.label ?? 'Normal',
                };
            });
        } else if (item.template === 'cultivo') {
            category = 'Urocultivos y Orina';
            rows = [
                { parameter: 'Microorganismo aislado', value: 'Escherichia coli', referenceRange: 'Negativo', status: 'Positivo' },
                { parameter: 'Recuento', value: '> 100,000 UFC/mL', referenceRange: '< 10,000 UFC/mL', status: 'Alto' },
                ...ANTIBIOTICS.map((ab) => ({
                    parameter: `Antibiograma · ${ab}`,
                    value:
                        sensitivity[ab] === 'S'
                            ? 'Sensible (S)'
                            : sensitivity[ab] === 'I'
                                ? 'Intermedio (I)'
                                : 'Resistente (R)',
                    referenceRange: 'S = Sensible · I = Intermedio · R = Resistente',
                    status: (sensitivity[ab] === 'R' ? 'Positivo' : 'Normal') as PrintableResultRow['status'],
                })),
            ];
        } else {
            category = 'Coproparasitoscópico y Heces';
            rows = [
                { parameter: 'Quistes / Trofozoítos', value: 'No se observaron', referenceRange: 'Negativo', status: 'Normal' },
                { parameter: 'Huevos / Larvas', value: 'No se observaron', referenceRange: 'Negativo', status: 'Normal' },
            ];
        }

        return {
            folio: item.id,
            patientName: item.patient,
            sampleDate: item.dueDate,
            reportDate: new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' }),
            category,
            studyName: item.study,
            rows,
        };
    };

    const buildMicroPrintable = (item: MicroResult): PrintableOrder => ({
        folio: item.id,
        patientName: `${item.company} — ${item.point}`,
        sampleDate: item.sampleDate,
        reportDate: new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' }),
        category: `Microbiología · ${item.service}`,
        studyName: item.parameters,
        observations: item.note,
        rows: [
            {
                parameter: item.parameters,
                value: item.status === 'certificado' ? 'Dentro de norma' : 'Fuera de norma',
                referenceRange: 'NOM-251 / Límites sanitarios',
                status: item.status === 'certificado' ? 'Normal' : 'Alto',
            },
        ],
    });

    const confirmValidate = () => {
        if (!selected) return;
        setResults((prev) =>
            prev.map((r) => (r.id === selected.id ? { ...r, status: 'listo' } : r))
        );
        setShowConfirm(false);
        setTab('listos');
    };

    const markDelivered = (id: string) => {
        setResults((prev) =>
            prev.map((r) => (r.id === id ? { ...r, status: 'entregado' } : r))
        );
    };

    return (
        <div className="space-y-5">
            {/* Barra superior: selector de área Clínicos | Microbiología */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                    {([
                        { id: 'clinicos', label: 'Clínicos' },
                        { id: 'microbiologia', label: `Microbiología (${MICRO_RESULTS.length})` },
                    ] as const).map((a) => (
                        <button
                            key={a.id}
                            onClick={() => setArea(a.id)}
                            className={`relative z-10 rounded-lg px-4 py-1.5 text-xs font-semibold transition ${area === a.id
                                ? 'text-slate-900 dark:text-white'
                                : 'text-slate-500 dark:text-slate-400'
                                }`}
                        >
                            {area === a.id && (
                                <motion.span
                                    layoutId="results-area-pill"
                                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                    className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm dark:bg-slate-900"
                                />
                            )}
                            {a.label}
                        </button>
                    ))}
                </div>

                {area === 'clinicos' && (
                    <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                        {([
                            { id: 'por_validar', label: `Por validar (${pendingList.length})` },
                            { id: 'listos', label: `Listos para entregar (${readyList.length})` },
                        ] as const).map((t) => (
                            <button
                                key={t.id}
                                onClick={() => setTab(t.id)}
                                className={`relative z-10 rounded-lg px-4 py-1.5 text-xs font-semibold transition ${tab === t.id ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
                                    }`}
                            >
                                {tab === t.id && (
                                    <motion.span
                                        layoutId="results-tab-pill"
                                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                        className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm dark:bg-slate-900"
                                    />
                                )}
                                {t.label}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* APARTADO 1: CLÍNICOS */}
            {area === 'clinicos' && (
                <>
                    {tab === 'por_validar' && (
                        selected ? (
                            <div className="grid gap-6 lg:grid-cols-3">
                                <div className="space-y-3">
                                    {pendingList.map((item) => (
                                        <button
                                            key={item.id}
                                            onClick={() => setSelectedId(item.id)}
                                            className={`w-full rounded-2xl border p-4 text-left transition ${selected.id === item.id
                                                ? 'border-sky-400 bg-white ring-2 ring-sky-100 dark:border-sky-500 dark:bg-slate-900 dark:ring-sky-900/40'
                                                : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                                                }`}
                                        >
                                            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">{item.id}</span>
                                            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{item.patient}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{item.study}</p>
                                            <p className="mt-1.5 text-[11px] text-slate-400">Entrega: {item.dueDate}</p>
                                        </button>
                                    ))}
                                </div>

                                <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
                                    <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            {selected.id} · Plantilla: <span className="capitalize">{selected.template}</span>
                                        </p>
                                        <h2 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">{selected.study}</h2>
                                        <p className="text-sm text-slate-600 dark:text-slate-300">Paciente: {selected.patient}</p>
                                    </div>

                                    {selected.template === 'numerico' && (
                                        <div className="mt-5 overflow-x-auto">
                                            <table className="w-full text-left text-sm">
                                                <thead>
                                                    <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                                                        <th className="pb-2">Parámetro</th>
                                                        <th className="pb-2">Resultado</th>
                                                        <th className="pb-2">Referencia</th>
                                                        <th className="pb-2 text-right">Estado</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                                    {NUMERIC_ROWS.map((row) => {
                                                        const val = numericValues[row.param] ?? '';
                                                        const flag = getFlag(val, row.min, row.max);
                                                        return (
                                                            <tr key={row.param}>
                                                                <td className="py-3 font-medium">{row.param}</td>
                                                                <td className="py-3">
                                                                    <div className="flex items-center gap-2">
                                                                        <input
                                                                            type="number"
                                                                            step="0.1"
                                                                            value={val}
                                                                            onChange={(e) =>
                                                                                setNumericValues((prev) => ({ ...prev, [row.param]: e.target.value }))
                                                                            }
                                                                            className="w-24 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-sm outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800"
                                                                        />
                                                                        <span className="text-xs text-slate-500">{row.unit}</span>
                                                                    </div>
                                                                </td>
                                                                <td className="py-3 text-xs text-slate-500">
                                                                    {row.min} – {row.max} {row.unit}
                                                                </td>
                                                                <td className="py-3 text-right">
                                                                    {flag && (
                                                                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${flag.cls}`}>
                                                                            {flag.label !== 'Normal' && <AlertTriangle className="h-3 w-3" />}
                                                                            {flag.label}
                                                                        </span>
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}

                                    {selected.template === 'cultivo' && (
                                        <div className="mt-5 space-y-4">
                                            <div className="grid gap-4 sm:grid-cols-2">
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium text-slate-500">Microorganismo aislado</label>
                                                    <input defaultValue="Escherichia coli" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800" />
                                                </div>
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium text-slate-500">Recuento</label>
                                                    <input defaultValue="> 100,000 UFC/mL" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800" />
                                                </div>
                                            </div>
                                            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                                                <p className="mb-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
                                                    Antibiograma (S = Sensible · I = Intermedio · R = Resistente)
                                                </p>
                                                <div className="space-y-2">
                                                    {ANTIBIOTICS.map((ab) => (
                                                        <div key={ab} className="flex items-center justify-between text-sm">
                                                            <span>{ab}</span>
                                                            <div className="flex gap-1.5">
                                                                {(['S', 'I', 'R'] as const).map((opt) => (
                                                                    <button
                                                                        key={opt}
                                                                        type="button"
                                                                        onClick={() => setSensitivity((prev) => ({ ...prev, [ab]: opt }))}
                                                                        className={`h-7 w-8 rounded-lg text-xs font-bold ${sensitivity[ab] === opt
                                                                            ? opt === 'S'
                                                                                ? 'bg-emerald-600 text-white'
                                                                                : opt === 'I'
                                                                                    ? 'bg-amber-500 text-white'
                                                                                    : 'bg-rose-600 text-white'
                                                                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                                                                            }`}
                                                                    >
                                                                        {opt}
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div className="mt-6 flex items-center justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
                                        <button
                                            onClick={() => setShowConfirm(true)}
                                            className={`transition hover:scale-[1.03] active:scale-[0.97] rounded-xl bg-gradient-to-r ${brand.gradient} px-5 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95`}
                                        >
                                            Revisar y validar
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
                                <CheckCircle2 className="mx-auto mb-2 h-6 w-6 text-emerald-500" />
                                Todos los estudios están validados. Revisa la pestaña <strong>Listos para entregar</strong>.
                            </div>
                        )
                    )}

                    {tab === 'listos' && (
                        <div className="space-y-3">
                            {readyList.map((item) => (
                                <div
                                    key={item.id}
                                    className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`}
                                >
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{item.id}</span>
                                            <span
                                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${item.status === 'entregado'
                                                    ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200'
                                                    : item.status === 'sin_recoger'
                                                        ? 'border border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                                                        : 'border border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/30 dark:bg-sky-500/15 dark:text-sky-200'
                                                    }`}
                                            >
                                                {item.status === 'entregado'
                                                    ? 'Entregado'
                                                    : item.status === 'sin_recoger'
                                                        ? 'Sin recoger'
                                                        : 'Listo'}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-base font-semibold text-slate-900 dark:text-white">{item.patient}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{item.study} · Entrega: {item.dueDate}</p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <button
                                            onClick={() => setPreviewOrder(buildPrintableOrder(item))}
                                            className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium transition hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700"
                                        >
                                            <FileText className="h-3.5 w-3.5" /> PDF
                                        </button>
                                        <button
                                            onClick={() => handleSendEmail(item.id)}
                                            className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${emailSentId === item.id
                                                ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                                                : 'border-slate-200 hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700'
                                                }`}
                                        >
                                            {emailSentId === item.id ? (
                                                <>
                                                    <CheckCircle2 className="h-3.5 w-3.5" /> Enviado
                                                </>
                                            ) : (
                                                <>
                                                    <Mail className="h-3.5 w-3.5" /> Correo
                                                </>
                                            )}
                                        </button>
                                        <button
                                            onClick={() => setPreviewOrder(buildPrintableOrder(item))}
                                            className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium transition hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700"
                                        >
                                            <Printer className="h-3.5 w-3.5" /> Imprimir
                                        </button>
                                        {item.status !== 'entregado' && (
                                            <button
                                                onClick={() => markDelivered(item.id)}
                                                className={`rounded-xl bg-gradient-to-r transition hover:scale-[1.03] active:scale-[0.97] ${brand.gradient} px-3.5 py-2 text-xs font-semibold text-white hover:opacity-95`}
                                            >
                                                Marcar entregado
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </>
            )}

            {/* APARTADO 2: MICROBIOLOGÍA (EMPRESAS) */}
            {area === 'microbiologia' && (
                <div className="space-y-3">
                    {MICRO_RESULTS.map((item) => (
                        <div
                            key={item.id}
                            className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`}
                        >
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                        {item.id}
                                    </span>
                                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                        {item.service}
                                    </span>
                                    <span
                                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${item.status === 'certificado'
                                            ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200'
                                            : 'border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-200'
                                            }`}
                                    >
                                        <span
                                            className={`h-1.5 w-1.5 rounded-full ${item.status === 'certificado' ? 'bg-emerald-500' : 'bg-rose-500'
                                                }`}
                                        />
                                        {item.status === 'certificado' ? 'Certificado' : 'Hallazgo'}
                                    </span>
                                </div>
                                <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                                    <Building2 className="h-4 w-4 text-slate-400" />
                                    {item.company} — <span className="font-normal text-slate-600 dark:text-slate-300">{item.point}</span>
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {item.parameters} · Toma: {item.sampleDate} · {item.note}
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    onClick={() => setPreviewOrder(buildMicroPrintable(item))}
                                    className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium transition hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700"
                                >
                                    <FileText className="h-3.5 w-3.5" /> PDF
                                </button>
                                <button
                                    onClick={() => handleSendEmail(item.id)}
                                    className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${emailSentId === item.id
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300'
                                        : 'border-slate-200 hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700'
                                        }`}
                                >
                                    {emailSentId === item.id ? (
                                        <>
                                            <CheckCircle2 className="h-3.5 w-3.5" /> Enviado
                                        </>
                                    ) : (
                                        <>
                                            <Mail className="h-3.5 w-3.5" /> Correo
                                        </>
                                    )}
                                </button>
                                <button
                                    onClick={() => setPreviewOrder(buildMicroPrintable(item))}
                                    className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium transition hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700"
                                >
                                    <Printer className="h-3.5 w-3.5" /> Imprimir
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal de confirmación para validar resultado */}
            <AnimatePresence>
                {showConfirm && selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.96, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.96, opacity: 0 }}
                            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
                        >
                            <div className="mb-3 flex items-center justify-between">
                                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                    Confirmar validación
                                </h3>
                                <button
                                    onClick={() => setShowConfirm(false)}
                                    className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-300">
                                ¿Deseas validar <strong>{selected.study}</strong> de <strong>{selected.patient}</strong> ({selected.id})?
                                Pasará a la pestaña <strong>Listos para entregar</strong>.
                            </p>
                            <div className="mt-5 flex justify-end gap-2">
                                <button
                                    onClick={() => setShowConfirm(false)}
                                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={confirmValidate}
                                    className={`rounded-xl bg-gradient-to-r ${brand.gradient} px-4 py-2 text-xs font-semibold text-white hover:opacity-95`}
                                >
                                    Sí, validar resultado
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Vista previa / impresión de reporte */}
            {previewOrder && (
                <PrintReportPreviewModal
                    order={previewOrder}
                    labName={labName}
                    logoUrl={logoUrl}
                    onClose={() => setPreviewOrder(null)}
                />
            )}
        </div>
    );
}
