import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    ClipboardList,
    FileCheck2,
    TestTube2,
    Microscope,
    ArrowLeftRight,
    Receipt,
    Building2,
    Settings,
    PanelLeftClose,
    PanelLeftOpen,
    FlaskConical,
} from 'lucide-react';
import { BRAND_PRESETS, type BrandPreset } from '../../appearance';

interface NavItem {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    badgeColor?: string;
}

interface NavGroup {
    title: string;
    items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
    {
        title: 'Operación',
        items: [
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'ordenes', label: 'Órdenes', icon: ClipboardList },
            { id: 'resultados', label: 'Resultados', icon: FileCheck2, badge: 14, badgeColor: 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300' },
            { id: 'muestras', label: 'Muestras & Toma', icon: TestTube2 },
            { id: 'microbiologia', label: 'Microbiología', icon: Microscope, badge: 5, badgeColor: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300' },
        ],
    },
    {
        title: 'Especialidades',
        items: [
            { id: 'maquila', label: 'Maquila / Derivaciones', icon: ArrowLeftRight },
        ],
    },
    {
        title: 'Finanzas',
        items: [
            { id: 'facturacion', label: 'Facturación & Caja', icon: Receipt },
        ],
    },
    {
        title: 'Empresa',
        items: [
            { id: 'empresas', label: 'Empresas / Clientes', icon: Building2 },
            { id: 'configuracion', label: 'Configuración', icon: Settings },
        ],
    },
];

interface SidebarProps {
    activeRoute: string;
    onSelect: (id: string) => void;
    collapsed: boolean;
    onToggleCollapse: () => void;
    preset: BrandPreset;
    labName: string;
    logoUrl: string | null;
}

export function Sidebar({
    activeRoute,
    onSelect,
    collapsed,
    onToggleCollapse,
    preset,
    labName,
    logoUrl,
}: SidebarProps) {
    const brand = BRAND_PRESETS[preset];

    return (
        <aside
            className={`flex h-full flex-col rounded-2xl border ${brand.sidebarBorder} ${brand.sidebarBg} shadow-sm transition-all duration-200 dark:border-slate-800 dark:bg-slate-900 ${collapsed ? 'w-[76px]' : 'w-[250px]'
                }`}
        >
            {/* Header / Logo */}
            <div
                className={`flex items-center px-4 ${collapsed ? 'h-auto flex-col gap-2 py-3' : 'h-16 justify-between'
                    }`}
            >
                <div className="flex items-center gap-2.5 overflow-hidden">
                    {logoUrl ? (
                        <img src={logoUrl} alt={labName} className="h-9 w-9 shrink-0 rounded-xl object-cover shadow-sm" />
                    ) : (
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${brand.gradient} text-white shadow-sm`}>
                            <FlaskConical className="h-5 w-5" />
                        </div>
                    )}
                    {!collapsed && (
                        <div className="leading-tight">
                            <p className="text-base font-bold tracking-tight text-slate-900 dark:text-white">{labName || 'LabCore'}</p>
                            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Gestión Clínica</p>
                        </div>
                    )}
                </div>
                <button
                    onClick={onToggleCollapse}
                    className="rounded-lg p-1.5 text-slate-500 transition hover:bg-white/70 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    title={collapsed ? 'Expandir menú' : 'Colapsar menú'}
                >
                    {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
                </button>
            </div>

            {/* Groups */}
            <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-3">
                {NAV_GROUPS.map((group) => (
                    <div key={group.title}>
                        {!collapsed && (
                            <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
                                {group.title}
                            </p>
                        )}
                        <ul className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                const isActive = activeRoute === item.id;
                                return (
                                    <li key={item.id}>
                                        <button
                                            onClick={() => onSelect(item.id)}
                                            className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                                                    ? brand.softText
                                                    : 'text-slate-600 hover:bg-white/60 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-white'
                                                }`}
                                        >
                                            {isActive && (
                                                <motion.span
                                                    layoutId="sidebar-active-pill"
                                                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                                    className={`absolute inset-0 rounded-xl ${brand.softBg}`}
                                                />
                                            )}
                                            <Icon className="relative z-10 h-4 w-4 shrink-0" />
                                            {!collapsed && (
                                                <>
                                                    <span className="relative z-10 flex-1 truncate text-left">{item.label}</span>
                                                    {item.badge !== undefined && (
                                                        <span className={`relative z-10 rounded-full px-2 py-0.5 text-[11px] font-semibold ${item.badgeColor}`}>
                                                            {item.badge}
                                                        </span>
                                                    )}
                                                </>
                                            )}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </nav>
        </aside>
    );
}
