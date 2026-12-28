import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useTheme } from '../../hooks/useTheme';
import { DEFAULT_APPEARANCE, type BrandPreset } from '../../appearance';

const ROUTE_TITLES: Record<string, string> = {
    dashboard: 'Dashboard / Vista General',
    ordenes: 'Órdenes de Trabajo',
    resultados: 'Resultados y Validación',
    muestras: 'Muestras & Toma',
    microbiologia: 'Microbiología (Empresas)',
    maquila: 'Maquila y Derivaciones',
    facturacion: 'Facturación & Caja',
    empresas: 'Empresas / Clientes',
    configuracion: 'Configuración',
};

export function AppLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const [preset, setPreset] = useState<BrandPreset>(DEFAULT_APPEARANCE.preset);
    const [labName, setLabName] = useState('LabCore');
    const [logoUrl, setLogoUrl] = useState<string | null>(null);

    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();

    const segment = location.pathname.replace('/app', '').replace('/', '') || 'dashboard';
    const title = ROUTE_TITLES[segment] ?? labName;

    const handleSelect = (id: string) => {
        navigate(id === 'dashboard' ? '/app' : `/app/${id}`);
    };

    return (
        <div className="flex h-screen gap-3 overflow-hidden bg-[#F8FAFC] p-3 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <Sidebar
                activeRoute={segment}
                onSelect={handleSelect}
                collapsed={collapsed}
                onToggleCollapse={() => setCollapsed((prev) => !prev)}
                preset={preset}
                labName={labName}
                logoUrl={logoUrl}
            />
            <div className="flex flex-1 flex-col overflow-hidden">
                <Topbar title={title} theme={theme} onToggleTheme={toggleTheme} preset={preset} />
                <main className="flex-1 overflow-y-auto px-1 pt-4 pb-6">
                    <Outlet context={{ theme, preset, setPreset, labName, setLabName, logoUrl, setLogoUrl }} />
                </main>
            </div>
        </div>
    );
}
