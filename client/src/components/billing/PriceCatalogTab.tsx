import { useState } from 'react';
import { Search } from 'lucide-react';

interface CatalogPriceRow {
    id: string;
    study: string;
    category: string;
    cost: number;
    marginPct: number;
    companyPrice: number;
}

const INITIAL_PRICES: CatalogPriceRow[] = [
    { id: '1', study: 'Biometría Hemática Completa', category: 'Sanguíneos', cost: 75, marginPct: 65, companyPrice: 180 },
    { id: '2', study: 'Química Sanguínea 6 Elementos', category: 'Sanguíneos', cost: 110, marginPct: 60, companyPrice: 240 },
    { id: '3', study: 'Perfil Lipídico', category: 'Sanguíneos', cost: 130, marginPct: 58, companyPrice: 270 },
    { id: '4', study: 'Exudado Faríngeo', category: 'Exudados', cost: 85, marginPct: 62, companyPrice: 190 },
    { id: '5', study: 'Urocultivo con Antibiograma', category: 'Urocultivos', cost: 160, marginPct: 55, companyPrice: 310 },
    { id: '6', study: 'Coproparasitoscópico Simple', category: 'Copro', cost: 55, marginPct: 68, companyPrice: 140 },
    { id: '7', study: 'Muestreo Agua (Alberca)', category: 'Microbiología', cost: 220, marginPct: 60, companyPrice: 480 },
    { id: '8', study: 'Muestreo Alimentos / Hielo', category: 'Microbiología', cost: 260, marginPct: 58, companyPrice: 540 },
];

const mxn = (n: number) =>
    n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });

export function PriceCatalogTab() {
    const [rows, setRows] = useState<CatalogPriceRow[]>(INITIAL_PRICES);
    const [query, setQuery] = useState('');

    const updateRow = (id: string, field: 'cost' | 'marginPct' | 'companyPrice', value: number) => {
        setRows((prev) =>
            prev.map((r) => (r.id === id ? { ...r, [field]: Number.isNaN(value) ? 0 : value } : r))
        );
    };

    const q = query.trim().toLowerCase();
    const filtered = rows.filter(
        (r) =>
            !q ||
            r.study.toLowerCase().includes(q) ||
            r.category.toLowerCase().includes(q)
    );

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
                <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                        Catálogo de Precios y Márgenes
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                        Ajusta el costo de insumos y el % de ganancia para calcular el precio al público automáticamente.
                    </p>
                </div>

                <div className="relative w-64">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Buscar estudio o categoría..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                    <thead>
                        <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/40">
                            <th className="px-5 py-3 font-semibold">Estudio</th>
                            <th className="px-5 py-3 font-semibold">Categoría</th>
                            <th className="px-5 py-3 font-semibold">Costo (insumos)</th>
                            <th className="px-5 py-3 font-semibold">Margen %</th>
                            <th className="px-5 py-3 text-right font-semibold">Precio público</th>
                            <th className="px-5 py-3 font-semibold">Precio empresa</th>
                            <th className="px-5 py-3 text-right font-semibold">Ganancia</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {filtered.map((row) => {
                            const publicPrice = Math.round(row.cost / Math.max(1 - row.marginPct / 100, 0.05));
                            const profit = publicPrice - row.cost;
                            return (
                                <tr key={row.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                                    <td className="px-5 py-3 font-semibold text-slate-900 dark:text-white">
                                        {row.study}
                                    </td>
                                    <td className="px-5 py-3">
                                        <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                            {row.category}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3">
                                        <input
                                            type="number"
                                            min={0}
                                            value={row.cost}
                                            onChange={(e) => updateRow(row.id, 'cost', Number(e.target.value))}
                                            className="w-24 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                        />
                                    </td>
                                    <td className="px-5 py-3">
                                        <div className="flex items-center gap-1">
                                            <input
                                                type="number"
                                                min={0}
                                                max={95}
                                                value={row.marginPct}
                                                onChange={(e) => updateRow(row.id, 'marginPct', Number(e.target.value))}
                                                className="w-16 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                            />
                                            <span className="text-slate-400">%</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-3 text-right font-bold text-slate-900 dark:text-white">
                                        {mxn(publicPrice)}
                                    </td>
                                    <td className="px-5 py-3">
                                        <input
                                            type="number"
                                            min={0}
                                            value={row.companyPrice}
                                            onChange={(e) => updateRow(row.id, 'companyPrice', Number(e.target.value))}
                                            className="w-24 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                        />
                                    </td>
                                    <td className="px-5 py-3 text-right font-bold text-emerald-700 dark:text-emerald-400">
                                        {mxn(profit)}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
