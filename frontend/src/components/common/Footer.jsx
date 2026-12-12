
import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-green-950 text-green-50">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">

        <div>

          <div className="mb-4 flex items-center gap-3">
            <Leaf size={28} />
            <h2 className="text-xl font-bold">LeafCare AI</h2>
          </div>

          <p className="text-sm leading-relaxed text-green-200">
            Une application intelligente de détection des maladies
            des feuilles de tomate basée sur le Deep Learning
            et l'intelligence artificielle explicable.
          </p>

        </div>

        <div>

          <h3 className="mb-4 font-semibold">Navigation</h3>

          <div className="flex flex-col gap-3 text-sm text-green-200">

            <Link to="/" className="hover:text-white">
              Accueil
            </Link>

            <Link to="/diagnostic" className="hover:text-white">
              Diagnostic
            </Link>

            <Link to="/maladies" className="hover:text-white">
              Bibliothèque des maladies
            </Link>

            <Link to="/performances" className="hover:text-white">
              Performances des modèles
            </Link>

            <Link to="/a-propos" className="hover:text-white">
              À propos
            </Link>

          </div>

        </div>

        <div>

          <h3 className="mb-4 font-semibold">Technologies</h3>

          <div className="flex flex-wrap gap-2">

            {[
              "React",
              "FastAPI",
              "TensorFlow",
              "MobileNetV2",
              "Grad-CAM",
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-green-900 px-3 py-1 text-xs"
              >
                {tech}
              </span>
            ))}

          </div>

          <p className="mt-5 text-sm text-green-200">
            Projet académique — EMSI
          </p>

        </div>

      </div>

      <div className="border-t border-green-800 px-6 py-5 text-center text-xs text-green-200">

        © {CURRENT_YEAR} LeafCare AI.
        Projet académique de Deep Learning.

      </div>

    </footer>
  );
}
