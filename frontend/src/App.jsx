
import { lazy, Suspense } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ScrollToTop from "./components/common/ScrollToTop";
import Loader from "./components/common/Loader";

const Home = lazy(() => import("./pages/Home"));

const Diagnostic = lazy(() => import("./pages/Diagnostic"));

const Diseases = lazy(() => import("./pages/Diseases"));

const DiseaseDetail = lazy(() => import("./pages/DiseaseDetail"));

const Performance = lazy(() => import("./pages/Performance"));

const About = lazy(() => import("./pages/About"));

const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center">
            <Loader message="Chargement de la page..." />
          </div>
        }
      >

        <Routes>

          <Route element={<MainLayout />}>

            <Route index element={<Home />} />

            <Route
              path="diagnostic"
              element={<Diagnostic />}
            />

            <Route
              path="maladies"
              element={<Diseases />}
            />

            <Route
              path="maladies/:className"
              element={<DiseaseDetail />}
            />

            <Route
              path="performances"
              element={<Performance />}
            />

            <Route
              path="a-propos"
              element={<About />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />

          </Route>

        </Routes>

      </Suspense>

    </BrowserRouter>
  );
}
