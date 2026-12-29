import { useState } from 'react';
import { Search, Bell, Sun, Moon, Plus } from 'lucide-react';
import { BRAND_PRESETS, type BrandPreset, type ThemeMode } from '../../appearance';
import { NewOrderModal } from '../orders/NewOrderModal';

interface TopbarProps {
    title: string;
    theme: ThemeMode;
    onToggleTheme: () => void;
    onNewOrder?: () => void;
    preset: BrandPreset;
}

export function Topbar({ title, theme, onToggleTheme, preset }: TopbarProps) {
    const brand = BRAND_PRESETS[preset];
    const [openNewOrder, setOpenNewOrder] = useState(false);

    return (
        <>
            <header className="flex h-16 shrink-0 items-center justify-between rounded-2xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center gap-6">
                    <h1 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h1>
                    <div className="relative hidden md:block">
                        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Buscar órdenes, pacientes o estudios..."
                            className="w-72 rounded-xl border border-slate-200 bg-slate-50 py-2 pr-4 pl-9 text-sm text-slate-700 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus:ring-sky-900/40"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={onToggleTheme}
                        className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                        title={theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
                    >
                        {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                    </button>

                    <button className="relative rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                        <Bell className="h-4 w-4" />
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500" />
                    </button>

                    <button
                        onClick={() => setOpenNewOrder(true)}
                        className={`flex items-center gap-1.5 rounded-xl bg-gradient-to-r ${brand.gradient} px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:scale-[1.03] hover:opacity-95 active:scale-[0.97]`}

                    >
                        <Plus className="h-4 w-4" />
                        Nueva Orden
                    </button>
                </div>
            </header>

            <NewOrderModal
                open={openNewOrder}
                onClose={() => setOpenNewOrder(false)}
            />
        </>
    );
}

