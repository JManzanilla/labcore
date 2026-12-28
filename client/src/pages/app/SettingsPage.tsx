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
        <div className="mx-auto max-w-4xl space-y-6">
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

            {/* Selector de 12 paletas */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                    Paleta de Colores
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Elige una combinación profesional. Todas están calibradas para modo claro y oscuro.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {(Object.keys(BRAND_PRESETS) as BrandPreset[]).map((key) => {
                        const item = BRAND_PRESETS[key];
                        const isSelected = preset === key;
                        return (
                            <button
                                key={key}
                                onClick={() => setPreset(key)}
                                className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${isSelected
                                        ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900 dark:border-white dark:bg-slate-800 dark:ring-white'
                                        : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60'
                                    }`}
                            >
                                <span
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white shadow-sm"
                                    style={{ backgroundColor: item.swatch }}
                                >
                                    {isSelected && <Check className="h-4 w-4" />}
                                </span>
                                <span className="truncate text-xs font-medium text-slate-800 dark:text-slate-200">
                                    {item.label}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
