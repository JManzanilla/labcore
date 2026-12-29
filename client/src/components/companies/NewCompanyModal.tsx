import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export interface NewCompanyPayload {
    name: string;
    businessType: 'Hotel' | 'Restaurante' | 'Empresa de comida' | 'Laboratorio maquila';
    contactName: string;
    email: string;
    phone: string;
    rfc: string;
}

interface NewCompanyModalProps {
    open: boolean;
    onClose: () => void;
    onCreate: (data: NewCompanyPayload) => void;
}

export function NewCompanyModal({ open, onClose, onCreate }: NewCompanyModalProps) {
    const [name, setName] = useState('');
    const [businessType, setBusinessType] =
        useState<NewCompanyPayload['businessType']>('Hotel');
    const [contactName, setContactName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [rfc, setRfc] = useState('');

    const resetAndClose = () => {
        setName('');
        setBusinessType('Hotel');
        setContactName('');
        setEmail('');
        setPhone('');
        setRfc('');
        onClose();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !email.trim()) return;
        onCreate({
            name: name.trim(),
            businessType,
            contactName: contactName.trim() || 'Por asignar',
            email: email.trim(),
            phone: phone.trim() || '—',
            rfc: rfc.trim().toUpperCase() || 'Pendiente',
        });
        resetAndClose();
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
                >
                    <motion.div
                        initial={{ scale: 0.96, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.96, opacity: 0 }}
                        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
                    >
                        <div className="mb-4 flex items-start justify-between">
                            <div>
                                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                    Nueva Empresa / Cliente
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Alta rápida. La empresa podrá completar su dirección y datos fiscales en su portal.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={resetAndClose}
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-3">
                                <div className="sm:col-span-2">
                                    <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                        Nombre comercial / Empresa *
                                    </label>
                                    <input
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Ej. Hotel Costa Azul"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                        Tipo
                                    </label>
                                    <select
                                        value={businessType}
                                        onChange={(e) =>
                                            setBusinessType(e.target.value as NewCompanyPayload['businessType'])
                                        }
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                    >
                                        <option value="Hotel">Hotel</option>
                                        <option value="Restaurante">Restaurante</option>
                                        <option value="Empresa de comida">Empresa de comida</option>
                                        <option value="Laboratorio maquila">Laboratorio maquila</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                        Contacto principal
                                    </label>
                                    <input
                                        value={contactName}
                                        onChange={(e) => setContactName(e.target.value)}
                                        placeholder="Ej. Lic. Mariana Ortiz"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                        Teléfono
                                    </label>
                                    <input
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="281 872 1044"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                        Correo de acceso *
                                    </label>
                                    <input
                                        required
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="calidad@empresa.mx"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                                        RFC (opcional)
                                    </label>
                                    <input
                                        value={rfc}
                                        onChange={(e) => setRfc(e.target.value)}
                                        placeholder="Se puede completar después"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs uppercase outline-none focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={resetAndClose}
                                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:scale-[1.03] hover:bg-sky-700 active:scale-[0.97]"
                                >
                                    Dar de alta
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
