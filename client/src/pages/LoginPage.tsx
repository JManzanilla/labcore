import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FlaskConical, Home } from 'lucide-react';

type LoginTab = 'paciente' | 'empresa' | 'personal';

export function LoginPage() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const initialTab = searchParams.get('tab');
    const activeTab: LoginTab =
        initialTab === 'empresa' || initialTab === 'personal' ? initialTab : 'paciente';

    const [folio, setFolio] = useState('');
    const [patientEmail, setPatientEmail] = useState('');
    const [companyEmail, setCompanyEmail] = useState('');
    const [companyPassword, setCompanyPassword] = useState('');
    const [staffEmail, setStaffEmail] = useState('');
    const [staffPassword, setStaffPassword] = useState('');

    const setTab = (tab: LoginTab) => {
        setSearchParams({ tab });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (activeTab === 'paciente') {
            navigate('/portal-paciente');
        } else if (activeTab === 'empresa') {
            navigate('/portal-empresa');
        } else {
            navigate('/app');
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-10 dark:bg-slate-950">
            {/* Botón Volver al inicio */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="mb-6">
                <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:bg-sky-500"
                >
                    <Home className="h-3.5 w-3.5" />
                    Volver al inicio
                </Link>
            </motion.div>


            {/* Tarjeta principal */}
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                {/* Logo */}
                <div className="mb-6 flex items-center justify-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-sky-600 text-white shadow-sm">
                        <FlaskConical className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                        LabCore
                    </span>
                </div>

                {/* Selector 3 pestañas */}
                <div className="mb-6 grid grid-cols-3 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                    {([
                        { id: 'paciente', label: 'Paciente' },
                        { id: 'empresa', label: 'Empresa' },
                        { id: 'personal', label: 'Personal' },
                    ] as const).map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setTab(t.id)}
                            className={`relative z-10 rounded-lg py-2 text-xs font-semibold transition ${activeTab === t.id
                                ? 'text-slate-900 dark:text-white'
                                : 'text-slate-500 dark:text-slate-400'
                                }`}
                        >
                            {activeTab === t.id && (
                                <motion.span
                                    layoutId="login-tab-pill"
                                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                    className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm dark:bg-slate-900"
                                />
                            )}
                            {t.label}
                        </button>
                    ))}
                </div>

                {/* Formularios */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {activeTab === 'paciente' && (
                        <>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                                    Folio de orden
                                </label>
                                <input
                                    value={folio}
                                    onChange={(e) => setFolio(e.target.value)}
                                    placeholder="Ej. ORD-2026-4819"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                                    Correo electrónico
                                </label>
                                <input
                                    type="email"
                                    value={patientEmail}
                                    onChange={(e) => setPatientEmail(e.target.value)}
                                    placeholder="paciente@correo.com"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:opacity-95 active:scale-[0.98]"
                            >
                                Ver mis resultados
                            </button>
                        </>
                    )}

                    {activeTab === 'empresa' && (
                        <>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                                    Correo corporativo
                                </label>
                                <input
                                    type="email"
                                    value={companyEmail}
                                    onChange={(e) => setCompanyEmail(e.target.value)}
                                    placeholder="calidad@empresa.com"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                                    Contraseña
                                </label>
                                <input
                                    type="password"
                                    value={companyPassword}
                                    onChange={(e) => setCompanyPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:opacity-95 active:scale-[0.98]"
                            >
                                Entrar al portal empresa
                            </button>
                        </>
                    )}

                    {activeTab === 'personal' && (
                        <>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                                    Correo del personal
                                </label>
                                <input
                                    type="email"
                                    value={staffEmail}
                                    onChange={(e) => setStaffEmail(e.target.value)}
                                    placeholder="usuario@labcore.com"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                                    Contraseña
                                </label>
                                <input
                                    type="password"
                                    value={staffPassword}
                                    onChange={(e) => setStaffPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:opacity-95 active:scale-[0.98]"
                            >
                                Iniciar sesión
                            </button>
                        </>
                    )}
                </form>
            </div>
        </div>
    );
}
