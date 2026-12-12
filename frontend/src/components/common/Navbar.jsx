import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Leaf,
  Home,
  ScanLine,
  BookOpen,
  BarChart3,
  Info,
  Menu,
  X,
} from "lucide-react";

const links = [
  { name: "Accueil", path: "/", icon: Home },
  { name: "Diagnostic", path: "/diagnostic", icon: ScanLine },
  { name: "Maladies", path: "/maladies", icon: BookOpen },
  { name: "Performances", path: "/performances", icon: BarChart3 },
  { name: "À propos", path: "/a-propos", icon: Info },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-green-100 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-4 sm:px-6">

        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-green-700 p-2.5 text-white">
            <Leaf size={25} />
          </div>

          <div>
            <span className="text-xl font-bold text-green-900">
              LeafCare AI
            </span>
            <p className="hidden text-xs text-slate-500 sm:block">
              Intelligent Plant Diagnosis
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          {links.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-green-100 text-green-800"
                    : "text-slate-600 hover:bg-green-50 hover:text-green-700"
                }`
              }
            >
              <Icon size={17} />
              {name}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-green-900 lg:hidden"
          aria-label="Ouvrir ou fermer le menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="space-y-2 border-t border-green-100 bg-white px-6 py-4 lg:hidden">
          {links.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 ${
                  isActive
                    ? "bg-green-100 text-green-800"
                    : "text-slate-600 hover:bg-green-50"
                }`
              }
            >
              <Icon size={19} />
              {name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}