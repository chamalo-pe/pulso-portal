import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./layouts/Layout";
import { lazy, Suspense } from "react";

const LoginPage = lazy(() =>
    import('./views/Login/LoginPage').then(module => ({
        default: module.LoginPage,
    }))
);

const IndexPage = lazy(() =>
    import('./views/IndexPage').then(module => ({
        default: module.IndexPage,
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
                    <Route path="/index" element={
                        <Suspense fallback="Cargando...">
                            <IndexPage />
                        </Suspense>
                    } />
                    <Route path="*" element={
                        <Suspense fallback="Cargando...">
                            <NotFoundPage />
                        </Suspense>
                    } />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}