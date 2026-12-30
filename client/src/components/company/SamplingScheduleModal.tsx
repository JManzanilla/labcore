import { useState } from 'react';
import { CalendarDays, Clock, CheckCircle2, X } from 'lucide-react';
import type { SamplingRequest, SamplingSlot } from '../../data/mockData';

const SLOTS: SamplingSlot[] = ['08:00 - 11:00', '11:00 - 14:00', '14:00 - 17:00'];
const SERVICE_OPTIONS: SamplingRequest['services'] = [
    'Alimentos',
    'Superficies',
    'Agua',
    'Clínico personal',
];

interface Props {
    companyName: string;
    onClose: () => void;
    onSubmit: (request: Omit<SamplingRequest, 'id' | 'status'>) => void;
}

export function SamplingScheduleModal({ companyName, onClose, onSubmit }: Props) {
    const [date, setDate] = useState('2027-01-05');
    const [slot, setSlot] = useState<SamplingSlot>('08:00 - 11:00');
    const [services, setServices] = useState<SamplingRequest['services']>(['Alimentos', 'Superficies']);
    const [address, setAddress] = useState('');
    const [contactName, setContactName] = useState('');
    const [notes, setNotes] = useState('');
    const [sent, setSent] = useState(false);

    const toggleService = (item: SamplingRequest['services'][number]) => {
        setServices((prev) =>
            prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!date || services.length === 0) return;
        onSubmit({ companyName, date, slot, services, address, contactName, notes });
        setSent(true);
    };

    if (sent) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-lg dark:border-slate-800 dark:bg-slate-900">
                    <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-500" />
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                        Solicitud enviada
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        Tu fecha preferida ({date}, {slot}) quedó como <strong>Pendiente de confirmar</strong>.
                        Te avisaremos por correo en cuanto el laboratorio asigne al técnico.
                    </p>
                    <button
                        onClick={onClose}
                        className="mt-5 w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Entendido
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
            <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <CalendarDays className="h-5 w-5 text-blue-600" />
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                            Solicitar fecha de muestreo
                        </h3>
                    </div>
                    <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                            Fecha preferida
                            <input
                                type="date"
                                required
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                            />
                        </label>

                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                            Horario
                            <div className="mt-1 flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
                                <Clock className="h-4 w-4 text-slate-400" />
                                <select
                                    value={slot}
                                    onChange={(e) => setSlot(e.target.value as SamplingSlot)}
                                    className="w-full bg-transparent text-sm outline-none"
                                >
                                    {SLOTS.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </div>
                        </label>
                    </div>

                    <div>
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            Servicios a muestrear
                        </span>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {SERVICE_OPTIONS.map((service) => {
                                const active = services.includes(service);
                                return (
                                    <button
                                        type="button"
                                        key={service}
                                        onClick={() => toggleService(service)}
                                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${active
                                                ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                                            }`}
                                    >
                                        {service}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <input
                        type="text"
                        required
                        placeholder="Dirección o área (ej. Cocina principal, sucursal Centro)"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                    />

                    <input
                        type="text"
                        required
                        placeholder="Persona que recibe al técnico"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                    />

                    <textarea
                        rows={2}
                        placeholder="Indicaciones de acceso (opcional)"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                    />

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={services.length === 0}
                            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            Solicitar muestreo
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
