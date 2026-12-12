import { AlertCircle, X } from "lucide-react";

export default function ErrorMessage({ message, onClose }) {
  if (!message) return null;

  return (
    <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">

      <AlertCircle
        size={22}
        className="shrink-0 text-red-600"
      />

      <div className="min-w-0 flex-1">

        <h3 className="font-semibold text-red-800">
          Une erreur est survenue
        </h3>

        <p className="mt-1 break-words text-sm text-red-700">
          {message}
        </p>

      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le message"
          className="text-red-600 hover:text-red-800"
        >
          <X size={18} />
        </button>
      )}

    </div>
  );
}