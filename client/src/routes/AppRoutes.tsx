import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { DashboardPage } from '../pages/app/DashboardPage';
import { SettingsPage } from '../pages/app/SettingsPage';

export function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/app" replace />} />
                <Route path="/app" element={<AppLayout />}>
                    <Route index element={<DashboardPage />} />
                    <Route path="configuracion" element={<SettingsPage />} />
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

