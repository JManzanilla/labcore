import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    FlaskConical,
    Microscope,
    ArrowLeftRight,
    TestTube2,
    ShieldCheck,
    Clock,
    ArrowRight,
} from 'lucide-react';
import { BRAND_PRESETS, DEFAULT_APPEARANCE } from '../appearance';

export function LandingPage() {
    const navigate = useNavigate();
    const brand = BRAND_PRESETS[DEFAULT_APPEARANCE.preset];

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            {/* Navbar */}
            <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
                    <div className="flex items-center gap-2.5">
                        <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${brand.gradient} text-white shadow-sm`}>
                            <FlaskConical className="h-5 w-5" />
                        </div>
                        <span className="text-lg font-bold tracking-tight">LabCore</span>
                    </div>

                    <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
                        <a href="#servicios" className="hover:text-sky-600 dark:hover:text-sky-400">Servicios</a>
                        <a href="#microbiologia" className="hover:text-sky-600 dark:hover:text-sky-400">Microbiología</a>
                        <a href="#maquila" className="hover:text-sky-600 dark:hover:text-sky-400">Maquila</a>
                    </nav>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => navigate('/login?tab=paciente')}
                            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                            Resultados
                        </button>
                        <button
                            onClick={() => navigate('/login?tab=empresa')}
                            className="hidden rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 sm:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                            Empresas
                        </button>
                        <button
                            onClick={() => navigate('/login?tab=personal')}
                            className={`rounded-xl bg-gradient-to-r ${brand.gradient} px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:opacity-95 sm:text-sm`}
                        >
                            Acceso Personal
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero */}
            <main className="mx-auto max-w-6xl px-6 py-16">
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
                        <ShieldCheck className="h-3.5 w-3.5" /> Plataforma Integral de Laboratorio Clínico
                    </span>
                    <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                        Gestión y Análisis Clínicos de Precisión
                    </h1>
                    <p className="mt-4 text-base text-slate-600 sm:text-lg dark:text-slate-400">
                        Resultados confiables en PDF, portal exclusivo de microbiología para hoteles y restaurantes, convenios de maquila y facturación automatizada.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <button
                            onClick={() => navigate('/login?tab=paciente')}
                            className={`flex items-center gap-2 rounded-xl bg-gradient-to-r ${brand.gradient} px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95`}
                        >
                            Consultar mis resultados <ArrowRight className="h-4 w-4" />
                        </button>
                        <button
                            onClick={() => navigate('/login?tab=empresa')}
                            className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        >
                            Agendar muestreo empresarial
                        </button>
                    </div>
                </div>

                {/* 3 Servicios principales */}
                <section id="servicios" className="mt-16 grid gap-6 md:grid-cols-3">
                    <motion.div
                        whileHover={{ y: -4 }}
                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
                            <TestTube2 className="h-5 w-5" />
                        </div>
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Análisis Clínicos</h2>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                            Pruebas de rutina y especializadas con entrega digital en PDF, impresión directa y envío automático por correo.
                        </p>
                    </motion.div>

                    <motion.div
                        id="microbiologia"
                        whileHover={{ y: -4 }}
                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                        <div className="mb-4 flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                                <Microscope className="h-5 w-5" />
                            </div>
                            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                                Hoteles y Restaurantes
                            </span>
                        </div>
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Microbiología para Empresas</h2>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                            Control sanitario de alimentos, superficies y agua potable. Agenda la fecha de muestreo, guarda tus datos fiscales y descarga tus reportes y facturas.
                        </p>
                    </motion.div>

                    <motion.div
                        id="maquila"
                        whileHover={{ y: -4 }}
                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                    >
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
                            <ArrowLeftRight className="h-5 w-5" />
                        </div>
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Convenios y Maquila</h2>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                            Rutas de recolección para laboratorios aliados y exportación de resultados en PDF, Excel o Word.
                        </p>
                    </motion.div>
                </section>

                {/* Barra de confianza */}
                <div className="mt-12 flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                    <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-sky-600" /> Resultados en 24 h</span>
                    <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Reportes validados para supervisión federal</span>
                </div>
            </main>
        </div>
    );
}
