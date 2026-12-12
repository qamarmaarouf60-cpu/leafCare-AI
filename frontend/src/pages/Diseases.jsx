import { useEffect, useMemo, useState } from "react";

import {
  BookOpen,
  Search,
  Filter,
  Leaf,
  X,
  RefreshCw,
} from "lucide-react";

import DiseaseCard from "../components/diseases/DiseaseCard";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";

import { getAllDiseases } from "../services/diseaseService";
import { getErrorMessage } from "../utils/formatters";

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function Diseases() {
  const [diseases, setDiseases] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadDiseases() {
      setLoading(true);
      setError("");

      try {
        const data = await getAllDiseases();

        const list = Array.isArray(data)
          ? data
          : data.diseases || data.classes;

        if (!Array.isArray(list)) {
          throw new Error(
            "Format inattendu de la liste des maladies."
          );
        }

        if (active) {
          setDiseases(list);
        }

      } catch (err) {
        if (active) {
          setError(
            err.response || err.request
              ? getErrorMessage(err)
              : err.message
          );
        }

      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDiseases();

    return () => {
      active = false;
    };

  }, [retry]);

  // Generate categories dynamically
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        diseases
          .map((disease) => disease.category)
          .filter(Boolean)
      ),
    ];

    return ["Toutes", ...uniqueCategories];

  }, [diseases]);

  // Search and category filtering
  const filteredDiseases = useMemo(() => {
    const query = normalizeText(search.trim());

    return diseases.filter((disease) => {
      const searchableText = normalizeText(
        [
          disease.name_fr,
          disease.name_en,
          disease.pathogen,
          disease.category,
          disease.class_name,
        ].join(" ")
      );

      const matchesSearch =
        searchableText.includes(query);

      const matchesCategory =
        category === "Toutes" ||
        disease.category === category;

      return matchesSearch && matchesCategory;
    });

  }, [diseases, search, category]);

  function resetFilters() {
    setSearch("");
    setCategory("Toutes");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">

      {/* Page Header */}
      <div className="mb-12 text-center">

        <div className="mb-5 inline-flex rounded-2xl bg-green-100 p-4 text-green-700">

          <BookOpen size={36} />

        </div>

        <h1 className="text-3xl font-bold text-green-950 sm:text-5xl">
          Bibliothèque des maladies
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-500">
          Découvrez les maladies et les classes de feuilles
          de tomate reconnues par notre modèle
          d'intelligence artificielle.
        </p>

      </div>

      {/* Loading */}
      {loading && (
        <Loader message="Chargement de la bibliothèque..." />
      )}

      {/* Error */}
      {!loading && error && (
        <div className="space-y-4">

          <ErrorMessage message={error} />

          <button
            type="button"
            onClick={() => setRetry((value) => value + 1)}
            className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-medium text-white hover:bg-green-800"
          >

            <RefreshCw size={18} />

            Réessayer

          </button>

        </div>
      )}

      {!loading && !error && (
        <>

          {/* Statistics */}
          <div className="mb-8 grid gap-4 sm:grid-cols-3">

            <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">

              <p className="text-sm text-slate-500">
                Classes disponibles
              </p>

              <p className="mt-2 text-3xl font-bold text-green-800">
                {diseases.length}
              </p>

            </div>

            <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">

              <p className="text-sm text-slate-500">
                Classes non saines
              </p>

              <p className="mt-2 text-3xl font-bold text-green-800">
                {
                  diseases.filter(
                    (disease) => !disease.is_healthy
                  ).length
                }
              </p>

            </div>

            <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">

              <p className="text-sm text-slate-500">
                Classes saines
              </p>

              <p className="mt-2 text-3xl font-bold text-green-800">
                {
                  diseases.filter(
                    (disease) => disease.is_healthy
                  ).length
                }
              </p>

            </div>

          </div>

          {/* Search and Filters */}
          <div className="mb-8 rounded-2xl border border-green-100 bg-white p-5 shadow-sm">

            <div className="relative">

              <Search
                size={21}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                aria-label="Rechercher une maladie"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Rechercher une maladie, un agent pathogène..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-12 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Effacer la recherche"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-600"
                >

                  <X size={20} />

                </button>
              )}

            </div>

            {/* Categories */}
            <div className="mt-5">

              <div className="mb-3 flex items-center gap-2">

                <Filter
                  size={18}
                  className="text-green-700"
                />

                <p className="text-sm font-semibold text-slate-700">
                  Filtrer par catégorie
                </p>

              </div>

              <div className="flex flex-wrap gap-2">

                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={category === item}
                    onClick={() => setCategory(item)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      category === item
                        ? "bg-green-700 text-white"
                        : "border border-green-100 bg-green-50 text-green-800 hover:bg-green-100"
                    }`}
                  >
                    {item}
                  </button>
                ))}

              </div>

            </div>

          </div>

          {/* Result Count */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

            <p className="text-sm text-slate-500">

              <span className="font-bold text-green-800">
                {filteredDiseases.length}
              </span>

              {" résultat(s) sur "}

              {diseases.length}

            </p>

            {(search || category !== "Toutes") && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-medium text-green-700 hover:underline"
              >
                Réinitialiser les filtres
              </button>
            )}

          </div>

          {/* Disease Cards */}
          {filteredDiseases.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {filteredDiseases.map((disease) => (
                <DiseaseCard
                  key={disease.class_name}
                  disease={disease}
                />
              ))}

            </div>
          ) : (
            <div className="rounded-2xl border border-green-100 bg-white px-6 py-16 text-center">

              <div className="mb-5 inline-flex rounded-full bg-green-100 p-5 text-green-700">

                <Search size={35} />

              </div>

              <h2 className="text-xl font-bold text-green-950">
                Aucun résultat trouvé
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Essayez un autre mot-clé ou modifiez
                les filtres sélectionnés.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-xl bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800"
              >
                Afficher toutes les classes
              </button>

            </div>
          )}

          {/* Information */}
          <div className="mt-10 flex items-start gap-4 rounded-2xl border border-green-200 bg-green-50 p-6">

            <Leaf
              size={28}
              className="shrink-0 text-green-700"
            />

            <div>

              <h3 className="font-bold text-green-900">
                À propos de cette bibliothèque
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-green-800">
                Cette bibliothèque présente les dix classes
                du modèle MobileNetV2 Fine-tuned, entraîné
                à partir du dataset PlantVillage.
                Les informations sont fournies à titre
                éducatif et ne remplacent pas les conseils
                d'un spécialiste agricole.
              </p>

            </div>

          </div>

        </>
      )}

    </section>
  );
}