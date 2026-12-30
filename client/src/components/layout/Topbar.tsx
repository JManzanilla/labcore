import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, Sun, Moon, Plus, Menu } from 'lucide-react';
import { BRAND_PRESETS, type BrandPreset, type ThemeMode } from '../../appearance';
import { NewOrderModal } from '../orders/NewOrderModal';

const MOCK_ALERTS = [
    { id: 1, title: 'Muestreo pendiente', detail: 'Restaurante El Fogón · 04 Ene', unread: true },
    { id: 2, title: 'Resultados listos', detail: '3 órdenes clínicas por validar', unread: true },
    { id: 3, title: 'Maquila recibida', detail: 'Lote MQ-2026-14 en laboratorio', unread: false },
];

interface TopbarProps {
    title: string;
    theme: ThemeMode;
    onToggleTheme: () => void;
    onNewOrder?: () => void;
    onOpenMenu?: () => void;
    preset: BrandPreset;
}

export function Topbar({ title, theme, onToggleTheme, onOpenMenu, preset }: TopbarProps) {
    const brand = BRAND_PRESETS[preset];
    const { pathname } = useLocation();
    const [openNewOrder, setOpenNewOrder] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);

    const hideNewOrder =
        pathname.startsWith('/app/facturacion') || pathname.startsWith('/app/configuracion');

    return (
        <>
            <header className="flex h-16 shrink-0 items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 shadow-sm sm:px-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex min-w-0 items-center gap-3 sm:gap-6">
                    <button
                        onClick={onOpenMenu}
                        className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
                        aria-label="Abrir menú"
                    >
                        <Menu className="h-5 w-5" />
                    </button>

                    <h1 className="truncate text-base font-semibold text-slate-900 sm:text-lg dark:text-white">
                        {title}
                    </h1>

                    <div className="relative hidden md:block">
                        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Buscar órdenes, pacientes o estudios..."
                            className="w-72 rounded-xl border border-slate-200 bg-slate-50 py-2 pr-4 pl-9 text-sm text-slate-700 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus:ring-sky-900/40"
                        />
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
                    <button
                        onClick={onToggleTheme}
                        className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                        title={theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
                    >
                        {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                    </button>

                    <div className="relative">
                        <button
                            onClick={() => setShowNotifications((prev) => !prev)}
                            className="relative rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                            title="Notificaciones"
                        >
                            <Bell className="h-4 w-4" />
                            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500" />
                        </button>

                        {showNotifications && (
                            <div className="absolute right-0 z-50 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-lg sm:w-80 dark:border-slate-800 dark:bg-slate-900">
                                <p className="mb-2 px-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                                    Notificaciones
                                </p>
                                <div className="space-y-1">
                                    {MOCK_ALERTS.map((alert) => (
                                        <div
                                            key={alert.id}
                                            className="rounded-xl px-3 py-2 text-xs hover:bg-slate-50 dark:hover:bg-slate-800"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="font-semibold text-slate-900 dark:text-white">
                                                    {alert.title}
                                                </span>
                                                {alert.unread && (
                                                    <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                                                )}
                                            </div>
                                            <p className="mt-0.5 text-slate-500 dark:text-slate-400">
                                                {alert.detail}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {!hideNewOrder && (
                        <button
                            onClick={() => setOpenNewOrder(true)}
                            className={`flex items-center gap-1.5 rounded-xl bg-gradient-to-r ${brand.gradient} px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:scale-[1.03] hover:opacity-95 active:scale-[0.97] sm:px-4`}
                        >
                            <Plus className="h-4 w-4" />
                            <span className="hidden sm:inline">Nueva Orden</span>
                        </button>
                    )}
                </div>
            </header>

            <NewOrderModal
                open={openNewOrder}
                onClose={() => setOpenNewOrder(false)}
            />
        </>
    );
}
