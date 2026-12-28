import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FlaskConical, ArrowLeft } from 'lucide-react';
import { BRAND_PRESETS, DEFAULT_APPEARANCE } from '../appearance';

type LoginTab = 'paciente' | 'empresa' | 'personal';

const TABS: { id: LoginTab; label: string }[] = [
    { id: 'paciente', label: 'Paciente' },
    { id: 'empresa', label: 'Empresa' },
    { id: 'personal', label: 'Personal' },
];

export function LoginPage() {
    const [searchParams] = useSearchParams();
    const initialTab = (searchParams.get('tab') as LoginTab) || 'personal';
    const [activeTab, setActiveTab] = useState<LoginTab>(
        ['paciente', 'empresa', 'personal'].includes(initialTab) ? initialTab : 'personal'
    );
    const navigate = useNavigate();
    const brand = BRAND_PRESETS[DEFAULT_APPEARANCE.preset];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (activeTab === 'personal') navigate('/app');
        if (activeTab === 'empresa') navigate('/portal-empresa');
        if (activeTab === 'paciente') navigate('/portal-paciente');
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] p-6 dark:bg-slate-950">
            <motion.button
                whileHover={{ x: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/')}
                className="mb-6 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
                <ArrowLeft className="h-4 w-4" /> Volver al inicio
            </motion.button>


            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-6 flex items-center justify-center gap-2.5">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${brand.gradient} text-white shadow-sm`}>
                        <FlaskConical className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">LabCore</span>
                </div>

                {/* Pestañas con píldora animada */}
                <div className="relative mb-6 grid grid-cols-3 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`relative z-10 rounded-lg py-2 text-xs font-semibold transition-colors ${activeTab === tab.id
                                ? 'text-slate-900 dark:text-white'
                                : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                                }`}
                        >
                            {activeTab === tab.id && (
                                <motion.span
                                    layoutId="login-tab-pill"
                                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                    className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm dark:bg-slate-900"
                                />
                            )}
                            {tab.label}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {activeTab === 'paciente' && (
                        <>
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Folio de orden</label>
                                <input
                                    type="text"
                                    placeholder="Ej. ORD-2026-4819"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Correo electrónico</label>
                                <input
                                    type="email"
                                    placeholder="paciente@correo.com"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                        </>
                    )}

                    {activeTab !== 'paciente' && (
                        <>
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Correo electrónico</label>
                                <input
                                    type="email"
                                    placeholder={activeTab === 'empresa' ? 'facturacion@hotel.com' : 'usuario@labcore.com'}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Contraseña</label>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>
                        </>
                    )}

                    <button
                        type="submit"
                        className={`w-full rounded-xl bg-gradient-to-r ${brand.gradient} py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95`}
                    >
                        {activeTab === 'paciente' && 'Ver mis resultados'}
                        {activeTab === 'empresa' && 'Entrar al Portal de Empresas'}
                        {activeTab === 'personal' && 'Entrar al Dashboard'}
                    </button>
                </form>
            </div>
        </div>
    );
}
