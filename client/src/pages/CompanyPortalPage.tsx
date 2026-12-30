import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    FlaskConical,
    Calendar,
    Building2,
    FileText,
    Receipt,
    CheckCircle2,
    LogOut,
    Sun,
    Moon,
    Pencil,
    Clock,
} from 'lucide-react';
import { BRAND_PRESETS, DEFAULT_APPEARANCE } from '../appearance';
import { useTheme } from '../hooks/useTheme';

const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const TIME_SLOTS = ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];

const REPORTS = [
    { date: '08 Ene 2027', type: 'Alimentos y Superficies', branch: 'Grand Riviera - Buffet', status: 'Cumple Norma (Negativo)', folio: 'MB-2027-018' },
    { date: '02 Ene 2027', type: 'Agua Potable', branch: 'Riviera Beach - Cisterna', status: 'Cumple Norma (Negativo)', folio: 'MB-2027-004' },
    { date: '18 Dic 2026', type: 'Alimentos', branch: 'Grand Riviera - Cocina', status: 'Cumple Norma (Negativo)', folio: 'MB-2026-392' },
];

export function CompanyPortalPage() {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();
    const brand = BRAND_PRESETS[DEFAULT_APPEARANCE.preset];

    const [selectedDay, setSelectedDay] = useState(21);
    const [selectedTime, setSelectedTime] = useState('09:00');
    const [sampleType, setSampleType] = useState('Alimentos, Superficies y Agua');
    const [branch, setBranch] = useState('Grand Riviera - Restaurante Principal');
    const [points, setPoints] = useState('Cocina caliente, Buffet, Hielo, Cisterna (4 puntos)');
    const [requested, setRequested] = useState(false);

    const [editingFiscal, setEditingFiscal] = useState(false);
    const [rfc, setRfc] = useState('GHR120405K89');
    const [razonSocial, setRazonSocial] = useState('Grupo Hotelero Riviera S.A. de C.V.');
    const [usoCfdi, setUsoCfdi] = useState('G03 - Gastos en general');
    const [correoFiscal, setCorreoFiscal] = useState('facturacion@grandriviera.com');

    const handleRequest = (e: React.FormEvent) => {
        e.preventDefault();
        setRequested(true);
        setTimeout(() => setRequested(false), 3500);
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            {/* Header flotante */}
            <div className="mx-auto max-w-6xl p-4">
                <header className="flex h-16 items-center justify-between rounded-2xl border border-slate-200 bg-white px-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex items-center gap-2.5">
                        <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${brand.gradient} text-white shadow-sm`}>
                            <FlaskConical className="h-5 w-5" />
                        </div>
                        <div className="leading-tight">
                            <p className="text-sm font-bold">LabCore</p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">Portal de Empresas · Microbiología</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="hidden items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 sm:flex dark:bg-slate-800 dark:text-slate-300">
                            <Building2 className="h-3.5 w-3.5" /> {razonSocial}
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

                {/* Contenido principal */}
                <div className="mt-6 grid gap-6 lg:grid-cols-3">
                    {/* Izquierda: Calendario + Selector de hora + Solicitud de muestreo */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="flex items-center gap-2 text-base font-semibold">
                                <Calendar className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                                Agendar Muestreo Microbiológico
                            </h2>
                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Enero 2027</span>
                        </div>

                        {/* Paso 1: Día */}
                        <p className="mb-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                            1. Elige el día
                        </p>
                        <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium text-slate-400">
                            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((d) => (
                                <div key={d} className="pb-1">{d}</div>
                            ))}
                        </div>
                        <div className="grid grid-cols-7 gap-2">
                            {DAYS.map((day) => {
                                const isSelected = selectedDay === day;
                                return (
                                    <button
                                        key={day}
                                        type="button"
                                        onClick={() => setSelectedDay(day)}
                                        className={`rounded-xl py-2.5 text-sm font-medium transition ${isSelected
                                            ? `bg-gradient-to-br ${brand.gradient} text-white shadow-sm`
                                            : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                                            }`}
                                    >
                                        {day}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Paso 2: Hora */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                            <label
                                htmlFor="sampling-time"
                                className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
                            >
                                <Clock className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                                2. Selecciona la hora del muestreo
                            </label>

                            <select
                                id="sampling-time"
                                value={selectedTime}
                                onChange={(e) => setSelectedTime(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:border-sky-400 sm:w-48 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                            >
                                {TIME_SLOTS.map((time) => (
                                    <option key={time} value={time}>
                                        {time} hrs
                                    </option>
                                ))}
                            </select>
                        </div>
                        {/* Paso 3: Datos del muestreo */}
                        <form onSubmit={handleRequest} className="mt-5 space-y-4 border-t border-slate-100 pt-5 dark:border-slate-800">
                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                                3. Confirma los detalles y solicita tu muestreo
                            </p>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Tipo de muestreo</label>
                                    <select
                                        value={sampleType}
                                        onChange={(e) => setSampleType(e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800"
                                    >
                                        <option>Alimentos, Superficies y Agua</option>
                                        <option>Alimentos preparados</option>
                                        <option>Superficies vivas e inertes</option>
                                        <option>Agua potable / hielo / cisterna</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Sucursal</label>
                                    <input
                                        value={branch}
                                        onChange={(e) => setBranch(e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800"
                                    />
                                </div>
                            </div>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Puntos de muestra</label>
                                    <input
                                        value={points}
                                        onChange={(e) => setPoints(e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-sky-400 dark:border-slate-700 dark:bg-slate-800"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Vista previa (Fecha y hora)</label>
                                    <input
                                        readOnly
                                        value={`${selectedDay} de Enero, 2027 · ${selectedTime} hrs`}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className={`w-full rounded-xl bg-gradient-to-r ${brand.gradient} py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95`}
                            >
                                Solicitar Muestreo
                            </button>

                            {requested && (
                                <motion.p
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 py-2 text-xs font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                                >
                                    <CheckCircle2 className="h-4 w-4" />
                                    Solicitud enviada para el {selectedDay} de Enero a las {selectedTime} hrs. Recibirás confirmación en {correoFiscal}.
                                </motion.p>
                            )}
                        </form>
                    </div>

                    {/* Derecha: Datos fiscales + Próxima cita */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="flex items-center gap-2 text-sm font-semibold">
                                    <Receipt className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                                    Datos Fiscales
                                </h2>
                                <button
                                    onClick={() => setEditingFiscal((prev) => !prev)}
                                    className="flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                                >
                                    <Pencil className="h-3 w-3" /> {editingFiscal ? 'Guardar' : 'Editar'}
                                </button>
                            </div>

                            {editingFiscal ? (
                                <div className="space-y-2.5 text-xs">
                                    <input value={rfc} onChange={(e) => setRfc(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-800" placeholder="RFC" />
                                    <input value={razonSocial} onChange={(e) => setRazonSocial(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-800" placeholder="Razón Social" />
                                    <input value={usoCfdi} onChange={(e) => setUsoCfdi(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-800" placeholder="Uso CFDI" />
                                    <input value={correoFiscal} onChange={(e) => setCorreoFiscal(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-800" placeholder="Correo fiscal" />
                                </div>
                            ) : (
                                <dl className="space-y-2.5 text-xs">
                                    <div>
                                        <dt className="text-slate-500 dark:text-slate-400">RFC</dt>
                                        <dd className="font-semibold text-slate-900 dark:text-white">{rfc}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-slate-500 dark:text-slate-400">Razón Social</dt>
                                        <dd className="font-semibold text-slate-900 dark:text-white">{razonSocial}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-slate-500 dark:text-slate-400">Uso CFDI</dt>
                                        <dd className="font-medium text-slate-800 dark:text-slate-200">{usoCfdi}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-slate-500 dark:text-slate-400">Correo Fiscal</dt>
                                        <dd className="font-medium text-slate-800 dark:text-slate-200">{correoFiscal}</dd>
                                    </div>
                                </dl>
                            )}
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <div className="mb-3 flex items-center justify-between">
                                <h2 className="text-sm font-semibold">Próxima Cita</h2>
                                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                                    Confirmada
                                </span>
                            </div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Jueves 14 Ene, 2027 · 08:30 AM</p>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Hotel Riviera Beach (Cocina y Agua)</p>
                            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Código: <span className="font-semibold text-slate-700 dark:text-slate-200">#SMP-2027-042</span></p>
                        </div>
                    </div>
                </div>

                {/* Historial de Reportes y Facturas */}
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <h2 className="mb-4 flex items-center gap-2 text-base font-semibold">
                        <FileText className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                        Últimos Reportes y Facturas CFDI
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                                    <th className="pb-3">Fecha</th>
                                    <th className="pb-3">Folio</th>
                                    <th className="pb-3">Tipo</th>
                                    <th className="pb-3">Sucursal</th>
                                    <th className="pb-3">Resultado / Estatus</th>
                                    <th className="pb-3 text-right">Descargas</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {REPORTS.map((r) => (
                                    <tr key={r.folio}>
                                        <td className="py-3 text-slate-600 dark:text-slate-400">{r.date}</td>
                                        <td className="py-3 font-medium">{r.folio}</td>
                                        <td className="py-3">{r.type}</td>
                                        <td className="py-3 text-slate-600 dark:text-slate-400">{r.branch}</td>
                                        <td className="py-3">
                                            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                                                {r.status}
                                            </span>
                                        </td>
                                        <td className="py-3 text-right">
                                            <div className="flex justify-end gap-2 text-xs font-medium text-sky-600 dark:text-sky-400">
                                                <button className="hover:underline">PDF Reporte</button>
                                                <button className="hover:underline">CFDI (PDF/XML)</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
