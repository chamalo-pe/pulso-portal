import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./layouts/Layout";
import { lazy, Suspense } from "react";
import { RequireAuth } from "./components/Auth/RequireAuth";
import { privateRoutes } from "./config/appRoute";

const LoginPage = lazy(() =>
    import('./views/Login/LoginPage').then(module => ({
        default: module.LoginPage,
    }))
);

const ErrorPage = lazy(() =>
    import('./views/Error/ErrorPage').then(module => ({
        default: module.ErrorPage,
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

                <Route path="/403" element={
                    <Suspense fallback="Cargando...">
                        <ErrorPage titleCode="403" description="No tiene permisos para acceder a esta página." />
                    </Suspense>
                } />

                <Route element={<RequireAuth />}>
                    <Route element={<Layout />}>
                        {privateRoutes.map(
                            ({ id, to, Component, allowedRoles }) => (
                                <Route
                                    key={id}
                                    element={
                                        <RequireAuth allowedRoles={allowedRoles} />
                                    }
                                >
                                    <Route
                                        path={to}
                                        element={
                                            <Suspense fallback="Cargando...">
                                                <Component />
                                            </Suspense>
                                        }
                                    />
                                </Route>
                            ),
                        )}
                    </Route>
                </Route>

                <Route path="*" element={
                    <Suspense fallback="Cargando...">
                        <ErrorPage titleCode="404" description="Está intentando acceder a una página inexistente." />
                    </Suspense>
                } />
            </Routes>
        </BrowserRouter>
    )
}