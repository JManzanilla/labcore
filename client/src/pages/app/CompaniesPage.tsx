import { useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Building2,
    Search,
    CheckCircle2,
    Clock,
    FileText,
    Mail,
    Phone,
    ArrowRight,
    Plus,
} from 'lucide-react';
import { BRAND_PRESETS, type BrandPreset } from '../../appearance';
import {
    NewCompanyModal,
    type NewCompanyPayload,
} from '../../components/companies/NewCompanyModal';

type FilterMode = 'todos' | 'completo' | 'factura_pendiente';

interface CompanyClient {
    id: string;
    name: string;
    businessType: NewCompanyPayload['businessType'];
    rfc: string;
    contactName: string;
    email: string;
    phone: string;
    plan: 'Paquete completo' | 'Por servicio';
    activeOrders: number;
    billingStatus: 'al_corriente' | 'pendiente';
}

const INITIAL_COMPANIES: CompanyClient[] = [
    {
        id: 'EMP-01',
        name: 'Hotel Costa Azul',
        businessType: 'Hotel',
        rfc: 'HCA180412AB3',
        contactName: 'Lic. Mariana Ortiz',
        email: 'calidad@hotelcostaazul.mx',
        phone: '281 872 1044',
        plan: 'Paquete completo',
        activeOrders: 4,
        billingStatus: 'pendiente',
    },
    {
        id: 'EMP-02',
        name: 'Restaurante La Palma',
        businessType: 'Restaurante',
        rfc: 'RLP200905KL8',
        contactName: 'Chef Roberto Díaz',
        email: 'administracion@lapalma.mx',
        phone: '281 872 3390',
        plan: 'Por servicio',
        activeOrders: 2,
        billingStatus: 'al_corriente',
    },
    {
        id: 'EMP-03',
        name: 'Comedores Industriales del Valle',
        businessType: 'Empresa de comida',
        rfc: 'CIV150223MN1',
        contactName: 'Ing. Carla Hernández',
        email: 'compras@comedoresdelvalle.mx',
        phone: '287 875 4410',
        plan: 'Paquete completo',
        activeOrders: 4,
        billingStatus: 'al_corriente',
    },
    {
        id: 'EMP-04',
        name: 'Cafetería Central',
        businessType: 'Restaurante',
        rfc: 'CCE210611PQ4',
        contactName: 'Luis Méndez',
        email: 'contacto@cafeteriacentral.mx',
        phone: '281 872 0081',
        plan: 'Por servicio',
        activeOrders: 1,
        billingStatus: 'pendiente',
    },
];

export function CompaniesPage() {
    const navigate = useNavigate();
    const { preset } = useOutletContext<{ preset: BrandPreset }>();
    const brand = BRAND_PRESETS[preset];

    const [companies, setCompanies] = useState<CompanyClient[]>(INITIAL_COMPANIES);
    const [filter, setFilter] = useState<FilterMode>('todos');
    const [search, setSearch] = useState('');
    const [openNewCompany, setOpenNewCompany] = useState(false);

    const filtered = companies.filter((c) => {
        const matchesFilter =
            filter === 'completo'
                ? c.plan === 'Paquete completo'
                : filter === 'factura_pendiente'
                    ? c.billingStatus === 'pendiente'
                    : true;
        const q = search.trim().toLowerCase();
        const matchesSearch =
            !q ||
            c.name.toLowerCase().includes(q) ||
            c.rfc.toLowerCase().includes(q) ||
            c.contactName.toLowerCase().includes(q);
        return matchesFilter && matchesSearch;
    });

    const counts = {
        total: companies.length,
        completo: companies.filter((c) => c.plan === 'Paquete completo').length,
        alCorriente: companies.filter((c) => c.billingStatus === 'al_corriente').length,
        pendiente: companies.filter((c) => c.billingStatus === 'pendiente').length,
    };

    return (
        <div className="space-y-4">
            {/* Barra superior */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                <div className="relative w-full max-w-sm">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar empresa, RFC o contacto..."
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-700 outline-none transition focus:border-sky-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                        {([
                            { id: 'todos', label: 'Todos' },
                            { id: 'completo', label: 'Paquete completo' },
                            { id: 'factura_pendiente', label: 'Factura pendiente' },
                        ] as const).map((t) => (
                            <button
                                key={t.id}
                                onClick={() => setFilter(t.id)}
                                className={`relative z-10 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${filter === t.id
                                    ? 'text-slate-900 dark:text-white'
                                    : 'text-slate-500 dark:text-slate-400'
                                    }`}
                            >
                                {filter === t.id && (
                                    <motion.span
                                        layoutId="companies-filter-pill"
                                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                        className="absolute inset-0 -z-10 rounded-lg bg-white shadow-sm dark:bg-slate-900"
                                    />
                                )}
                                {t.label}
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => setOpenNewCompany(true)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:bg-sky-500"
                    >
                        <Plus className="h-3.5 w-3.5" />
                        Nueva Empresa
                    </button>
                </div>
            </div>

            {/* Tarjetas resumen */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { label: 'Empresas registradas', value: counts.total, icon: Building2, iconCls: 'text-slate-400' },
                    { label: 'Paquete completo', value: counts.completo, icon: FileText, iconCls: 'text-sky-500' },
                    { label: 'Al corriente', value: counts.alCorriente, icon: CheckCircle2, iconCls: 'text-emerald-500' },
                    { label: 'Factura pendiente', value: counts.pendiente, icon: Clock, iconCls: 'text-amber-500' },
                ].map((card) => {
                    const Icon = card.icon;
                    return (
                        <div
                            key={card.label}
                            className={`rounded-2xl border border-slate-200 bg-white px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                    {card.label}
                                </span>
                                <Icon className={`h-4 w-4 ${card.iconCls}`} />
                            </div>
                            <p className="mt-1.5 text-2xl font-bold text-slate-900 dark:text-white">
                                {card.value}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Directorio de empresas */}
            <div className="space-y-3">
                {filtered.map((company) => (
                    <div
                        key={company.id}
                        className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${brand.cardHover} dark:border-slate-800 dark:bg-slate-900`}
                    >
                        <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-slate-900 dark:text-white">
                                    {company.name}
                                </span>
                                <span className="text-xs text-slate-400">· {company.businessType}</span>
                                <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                    {company.plan}
                                </span>
                                <span
                                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${company.billingStatus === 'al_corriente'
                                        ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-200'
                                        : 'border border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-200'
                                        }`}
                                >
                                    <span
                                        className={`h-1.5 w-1.5 rounded-full ${company.billingStatus === 'al_corriente' ? 'bg-emerald-500' : 'bg-amber-500'
                                            }`}
                                    />
                                    {company.billingStatus === 'al_corriente' ? 'Al corriente' : 'Factura pendiente'}
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                                <span>
                                    RFC: <strong className="font-semibold text-slate-700 dark:text-slate-200">{company.rfc}</strong>
                                </span>
                                <span>Contacto: {company.contactName}</span>
                                <span className="inline-flex items-center gap-1">
                                    <Mail className="h-3.5 w-3.5 text-slate-400" />
                                    {company.email}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                    <Phone className="h-3.5 w-3.5 text-slate-400" />
                                    {company.phone}
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-xs text-slate-400">
                                {company.activeOrders} {company.activeOrders === 1 ? 'orden activa' : 'órdenes activas'}
                            </span>
                            <button
                                type="button"
                                onClick={() => navigate('/app/microbiologia')}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-600 hover:bg-sky-600 hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:bg-sky-500"
                            >
                                Ver servicios
                                <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <NewCompanyModal
                open={openNewCompany}
                onClose={() => setOpenNewCompany(false)}
                onCreate={(data) =>
                    setCompanies((prev) => [
                        {
                            id: `EMP-0${prev.length + 1}`,
                            ...data,
                            plan: 'Por servicio',
                            activeOrders: 0,
                            billingStatus: 'al_corriente',
                        },
                        ...prev,
                    ])
                }
            />
        </div>
    );
}
