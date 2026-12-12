import { useEffect, useRef, useState } from "react";
import {
  UploadCloud,
  Image as ImageIcon,
  X,
  AlertCircle,
} from "lucide-react";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = /\.(jpg|jpeg|png)$/i;

export default function ImageUpload({ file, onFileChange, disabled }) {
  const inputRef = useRef(null);

  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  function handleFile(selectedFile) {
    if (!selectedFile || disabled) return;

    setError("");

    if (!ALLOWED_EXTENSIONS.test(selectedFile.name)) {
      setError("Format non autorisé. Utilisez JPG, JPEG ou PNG.");
      return;
    }

    if (selectedFile.size === 0) {
      setError("Le fichier sélectionné est vide.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("La taille maximale autorisée est de 10 Mo.");
      return;
    }

    onFileChange(selectedFile);
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);

    handleFile(event.dataTransfer.files[0]);
  }

  function removeFile() {
    onFileChange(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-4">

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png"
        disabled={disabled}
        className="hidden"
        onChange={(event) => {
          handleFile(event.target.files[0]);
          event.target.value = "";
        }}
      />

      {!file ? (
        <button
          type="button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`flex min-h-64 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
            dragging
              ? "border-green-600 bg-green-100"
              : "border-green-300 bg-green-50 hover:bg-green-100"
          }`}
        >

          <div className="mb-5 rounded-2xl bg-white p-5 text-green-700 shadow-sm">
            <UploadCloud size={40} />
          </div>

          <h3 className="font-semibold text-green-900">
            Glissez-déposez votre image ici
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            ou cliquez pour sélectionner un fichier
          </p>

          <p className="mt-5 text-xs text-slate-500">
            JPG, JPEG, PNG — Maximum 10 Mo
          </p>

        </button>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-green-200 bg-green-50">

          <div className="relative">

            {preview && (
              <img
                src={preview}
                alt="Feuille sélectionnée"
                className="h-80 w-full object-contain"
              />
            )}

            <button
              type="button"
              disabled={disabled}
              onClick={removeFile}
              aria-label="Supprimer l'image"
              className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-600 shadow-md hover:bg-red-50"
            >
              <X size={20} />
            </button>

          </div>

          <div className="flex items-center gap-3 border-t border-green-200 bg-white p-4">

            <ImageIcon
              size={24}
              className="shrink-0 text-green-700"
            />

            <div className="min-w-0 flex-1">

              <p className="truncate text-sm font-semibold text-slate-800">
                {file.name}
              </p>

              <p className="text-xs text-slate-500">
                {(file.size / 1024 / 1024).toFixed(2)} Mo
              </p>

            </div>

            <button
              type="button"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
              className="text-sm font-medium text-green-700 hover:underline"
            >
              Modifier
            </button>

          </div>
        </div>
      )}

      {error && (
        <div role="alert" className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={20} className="shrink-0" />
          {error}
        </div>
      )}

    </div>
  );
}
