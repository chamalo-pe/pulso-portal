import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./layouts/Layout";
import { lazy, Suspense } from "react";

const LoginPage = lazy(() =>
    import('./views/Login/LoginPage').then(module => ({
        default: module.LoginPage,
    }))
);

const DashboardPage = lazy(() =>
    import('./views/Dashboard/DashboardPage').then(module => ({
        default: module.DashboardPage,
    }))
);

const MembersPage = lazy(() =>
    import('./views/Members/MembersPage').then(module => ({
        default: module.MembersPage,
    }))
);

const NotFoundPage = lazy(() =>
    import('./views/NotFound/NotFoundPage').then(module => ({
        default: module.NotFoundPage,
    }))
);

export const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={
                    <Suspense fallback="Cargando...">
                        <LoginPage />
                    </Suspense>
                } />

                <Route element={<Layout />}>
                    <Route path="/dashboard" element={
                        <Suspense fallback="Cargando...">
                            <DashboardPage />
                        </Suspense>
                    } />
                    <Route path="/socios" element={
                        <Suspense fallback="Cargando...">
                            <MembersPage />
                        </Suspense>
                    } />
                </Route>

                <Route path="*" element={
                    <Suspense fallback="Cargando...">
                        <NotFoundPage />
                    </Suspense>
                } />
            </Routes>
        </BrowserRouter>
    )
}