import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { AppLayout } from '../components/layout/AppLayout';
import { DashboardPage } from '../pages/app/DashboardPage';
import { SettingsPage } from '../pages/app/SettingsPage';
import { CompanyPortalPage } from '../pages/CompanyPortalPage';
import { PatientPortalPage } from '../pages/PatientPortalPage';
import { OrdersPage } from '../pages/app/OrdersPage';
import { ResultsPage } from '../pages/app/ResultsPage';
import { MicrobiologyPage } from '../pages/app/MicrobiologyPage';
import { MaquilaPage } from '../pages/app/MaquilaPage';
import { SamplesPage } from '../pages/app/SamplesPage';
import { CompaniesPage } from '../pages/app/CompaniesPage';
import { BillingPage } from '../pages/app/BillingPage';


export function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/portal-empresa" element={<CompanyPortalPage />} />
                <Route path="/portal-paciente" element={<PatientPortalPage />} />
                <Route
                    path="/portal-empresa"
                    element={<div className="p-8 text-center text-slate-500">Portal de Empresas — Microbiología (próximamente)</div>}
                />
                <Route path="/app" element={<AppLayout />}>
                    <Route path="ordenes" element={<OrdersPage />} />
                    <Route index element={<DashboardPage />} />
                    <Route path="configuracion" element={<SettingsPage />} />
                    <Route path="resultados" element={<ResultsPage />} />
                    <Route path="microbiologia" element={<MicrobiologyPage />} />
                    <Route path="maquila" element={<MaquilaPage />} />
                    <Route path="muestras" element={<SamplesPage />} />
                    <Route path="empresas" element={<CompaniesPage />} />
                    <Route path="facturacion" element={<BillingPage />} />
                    <Route
                        path="*"
                        element={
                            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-slate-500 dark:border-slate-800 dark:bg-slate-900">
                                Módulo en construcción
                            </div>
                        }
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

