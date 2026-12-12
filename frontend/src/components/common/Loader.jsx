import { LoaderCircle } from "lucide-react";

export default function Loader({
  message = "Analyse en cours...",
}) {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center rounded-2xl border border-green-100 bg-white px-6 py-12"
    >

      <div className="mb-5 rounded-full bg-green-100 p-5">
        <LoaderCircle
          size={40}
          className="animate-spin text-green-700"
        />
      </div>

      <h3 className="font-semibold text-green-900">
        {message}
      </h3>

      <p className="mt-2 text-center text-sm text-slate-500">
        Veuillez patienter quelques instants.
      </p>

    </div>
  );
}