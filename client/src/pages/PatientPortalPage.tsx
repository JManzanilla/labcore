import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    FlaskConical,
    FileText,
    Download,
    Printer,
    Receipt,
    CheckCircle2,
    LogOut,
    Sun,
    Moon,
    User,
} from 'lucide-react';
import { BRAND_PRESETS, DEFAULT_APPEARANCE } from '../appearance';
import { useTheme } from '../hooks/useTheme';

const PATIENT_RESULTS = [
    { folio: 'ORD-2026-4819', date: '28 Dic 2026', study: 'Perfil Tiroideo Completo', doctor: 'Dr. Carlos Mendoza', status: 'Listo' },
    { folio: 'ORD-2026-4790', date: '15 Dic 2026', study: 'Biometría Hemática + Química Sanguínea', doctor: 'Dra. Beatriz Vega', status: 'Listo' },
    { folio: 'ORD-2026-4880', date: '28 Dic 2026', study: 'Examen General de Orina', doctor: 'Dr. Carlos Mendoza', status: 'En proceso' },
];

export function PatientPortalPage() {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();
    const brand = BRAND_PRESETS[DEFAULT_APPEARANCE.preset];
    const [invoiceSent, setInvoiceSent] = useState<string | null>(null);

    const handleInvoice = (folio: string) => {
        setInvoiceSent(folio);
        setTimeout(() => setInvoiceSent(null), 3000);
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <div className="mx-auto max-w-5xl p-4">
                {/* Header flotante */}
                <header className="flex h-16 items-center justify-between rounded-2xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center gap-2.5">
                        <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${brand.gradient} text-white shadow-sm`}>
                            <FlaskConical className="h-5 w-5" />
                        </div>
                        <div className="leading-tight">
                            <p className="text-sm font-bold">LabCore</p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Portal de Pacientes</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="hidden items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 sm:flex dark:bg-slate-800 dark:text-slate-300">
                            <User className="h-3.5 w-3.5" /> Sofía Méndez Ríos
                        </span>
                        <button
                            onClick={toggleTheme}
                            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                            title="Cambiar tema"
                        >
                            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                            <LogOut className="h-3.5 w-3.5" /> Salir
                        </button>
                    </div>
                </header>

                {/* Banner de notificación si pidió factura */}
                {invoiceSent && (
                    <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300"
                    >
                        <CheckCircle2 className="h-4 w-4" />
                        Solicitud de factura registrada para el folio {invoiceSent}. Te llegará por correo.
                    </motion.div>
                )}

                {/* Lista de estudios */}
                <div className="mt-6 space-y-4">
                    <h1 className="text-lg font-semibold">Mis Resultados</h1>

                    {PATIENT_RESULTS.map((item) => {
                        const isReady = item.status === 'Listo';
                        return (
                            <motion.div
                                key={item.folio}
                                whileHover={{ y: -2 }}
                                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900"
                            >
                                <div>
                                    <div className="flex items-center gap-2.5">
                                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{item.folio}</span>
                                        <span
                                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${isReady
                                                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                                                    : 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300'
                                                }`}
                                        >
                                            {item.status}
                                        </span>
                                    </div>
                                    <h2 className="mt-1 text-base font-semibold text-slate-900 dark:text-white">{item.study}</h2>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        {item.date} · Solicitado por {item.doctor}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    <button
                                        disabled={!isReady}
                                        className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${isReady
                                                ? `bg-gradient-to-r ${brand.gradient} text-white shadow-sm hover:opacity-95`
                                                : 'cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
                                            }`}
                                    >
                                        <FileText className="h-3.5 w-3.5" /> Ver PDF
                                    </button>
                                    <button
                                        disabled={!isReady}
                                        onClick={() => window.print()}
                                        className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                                        title="Imprimir"
                                    >
                                        <Printer className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                        disabled={!isReady}
                                        className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                                        title="Descargar"
                                    >
                                        <Download className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                        onClick={() => handleInvoice(item.folio)}
                                        className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                                    >
                                        <Receipt className="h-3.5 w-3.5" /> Facturar
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
