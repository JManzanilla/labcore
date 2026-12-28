import { useOutletContext } from 'react-router-dom';
import { Check, Upload } from 'lucide-react';
import { BRAND_PRESETS, type BrandPreset } from '../../appearance';

interface LayoutContext {
    preset: BrandPreset;
    setPreset: (preset: BrandPreset) => void;
    labName: string;
    setLabName: (name: string) => void;
    logoUrl: string | null;
    setLogoUrl: (url: string | null) => void;
}

export function SettingsPage() {
    const { preset, setPreset, labName, setLabName, logoUrl, setLogoUrl } =
        useOutletContext<LayoutContext>();

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setLogoUrl(URL.createObjectURL(file));
    };

    return (
        <div className="mx-auto max-w-5xl space-y-6">
            {/* Identidad del Laboratorio */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                    Identidad del Laboratorio
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Personaliza el nombre y logo que verá tu equipo y tus clientes.
                </p>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                            Nombre del laboratorio
                        </label>
                        <input
                            type="text"
                            value={labName}
                            onChange={(e) => setLabName(e.target.value)}
                            placeholder="Ej. LabCore"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                            Logo (vista previa local)
                        </label>
                        <div className="flex items-center gap-3">
                            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
                                <Upload className="h-4 w-4" />
                                Subir imagen
                                <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
                            </label>
                            {logoUrl && (
                                <button
                                    onClick={() => setLogoUrl(null)}
                                    className="text-xs font-medium text-rose-600 hover:underline dark:text-rose-400"
                                >
                                    Quitar
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Selector de 12 paletas con mini vista previa */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                    Paleta de Colores
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Haz clic en cualquier diseño para aplicarlo en vivo. Todos están calibrados para modo claro y oscuro.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {(Object.keys(BRAND_PRESETS) as BrandPreset[]).map((key) => {
                        const item = BRAND_PRESETS[key];
                        const isSelected = preset === key;
                        return (
                            <button
                                key={key}
                                onClick={() => setPreset(key)}
                                className={`group overflow-hidden rounded-2xl border text-left transition ${isSelected
                                        ? 'border-slate-900 ring-2 ring-slate-900/15 dark:border-white dark:ring-white/20'
                                        : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                                    }`}
                            >
                                {/* Mini maqueta del dashboard */}
                                <div className="flex h-24 gap-1.5 bg-[#F8FAFC] p-2 dark:bg-slate-950">
                                    {/* Mini sidebar */}
                                    <div
                                        className={`flex w-10 flex-col gap-1.5 rounded-lg border p-1.5 ${item.sidebarBg} ${item.sidebarBorder} dark:border-slate-800 dark:bg-slate-900`}
                                    >
                                        <div className={`h-3 w-full rounded bg-gradient-to-r ${item.gradient}`} />
                                        <div className="h-1.5 w-full rounded bg-white/90 dark:bg-slate-700/60" />
                                        <div className="h-1.5 w-4/5 rounded bg-slate-400/35" />
                                        <div className="h-1.5 w-3/4 rounded bg-slate-400/35" />
                                    </div>

                                    {/* Mini contenido */}
                                    <div className="flex flex-1 flex-col gap-1.5">
                                        {/* Mini topbar */}
                                        <div className="flex h-5 items-center justify-between rounded-md border border-slate-200 bg-white px-1.5 dark:border-slate-800 dark:bg-slate-900">
                                            <div className="h-1.5 w-10 rounded bg-slate-200 dark:bg-slate-700" />
                                            <div className={`h-2.5 w-7 rounded bg-gradient-to-r ${item.gradient}`} />
                                        </div>
                                        {/* Mini tarjetas */}
                                        <div className="grid flex-1 grid-cols-3 gap-1.5">
                                            <div className="rounded-md border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
                                                <div className="h-1.5 w-4 rounded bg-slate-200 dark:bg-slate-700" />
                                                <div
                                                    className="mt-1.5 h-2 w-6 rounded"
                                                    style={{ backgroundColor: item.swatch }}
                                                />
                                            </div>
                                            <div className="rounded-md border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
                                                <div className="h-1.5 w-4 rounded bg-slate-200 dark:bg-slate-700" />
                                                <div className="mt-1.5 h-2 w-6 rounded bg-amber-500/80" />
                                            </div>
                                            <div className="rounded-md border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
                                                <div className="h-1.5 w-4 rounded bg-slate-200 dark:bg-slate-700" />
                                                <div className="mt-1.5 h-2 w-6 rounded bg-emerald-500/80" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Pie de la tarjeta con nombre y palomita */}
                                <div className="flex items-center justify-between border-t border-slate-100 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900">
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="h-3.5 w-3.5 rounded-full shadow-inner"
                                            style={{ backgroundColor: item.swatch }}
                                        />
                                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
                                            {item.label}
                                        </span>
                                    </div>
                                    {isSelected && (
                                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900">
                                            <Check className="h-3 w-3" />
                                        </span>
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
