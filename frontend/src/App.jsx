import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Diagnostic from "./pages/Diagnostic";
import Diseases from "./pages/Diseases";
import DiseaseDetail from "./pages/DiseaseDetail";
import Performance from "./pages/Performance";
import About from "./pages/About";

function TemporaryPage({ title }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 text-center">

      <h1 className="text-4xl font-bold text-green-900">
        {title}
      </h1>

      <p className="mt-5 text-slate-500">
        Page en cours de développement.
      </p>

    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route element={<MainLayout />}>

          <Route
            index
            element={<Home />}
          />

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
            element={
              <TemporaryPage title="Page introuvable" />
            }
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}