"use client";

import { useState } from "react";

type Certificate = { id: string; name: string; role: string; issued: string };
type Result =
  | { status: "valid"; certificate: Certificate }
  | { status: "invalid"; message: string };

export default function VerifyForm() {
  const [id, setId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(`/api/verify?id=${encodeURIComponent(id)}`);
      const data = await res.json();
      if (res.ok && data.valid) {
        setResult({ status: "valid", certificate: data.certificate });
      } else {
        setResult({
          status: "invalid",
          message: data.error ?? "Could not verify this ID.",
        });
      }
    } catch {
      setResult({ status: "invalid", message: "Something went wrong. Try again." });
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResult(null);
    setId("");
  }

  if (result) {
    const valid = result.status === "valid";
    return (
      <div
        className={`rounded-2xl border p-6 ${
          valid ? "border-green-600 bg-green-950/30" : "border-red-600 bg-red-950/30"
        }`}
      >
        <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
          Official result
        </p>
        {result.status === "valid" ? (
          <div className="mt-3">
            <p className="text-2xl font-extrabold text-green-400">✓ Valid certificate</p>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-400">ID</dt>
                <dd className="font-bold">{result.certificate.id}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-400">Name</dt>
                <dd className="font-bold">{result.certificate.name}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-400">Track</dt>
                <dd className="font-bold">{result.certificate.role}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-neutral-400">Issued</dt>
                <dd className="font-bold">{result.certificate.issued}</dd>
              </div>
            </dl>
          </div>
        ) : (
          <div className="mt-3">
            <p className="text-2xl font-extrabold text-red-400">✗ Not found</p>
            <p className="mt-2 text-sm text-neutral-300">{result.message}</p>
          </div>
        )}
        <button
          onClick={reset}
          className="mt-6 text-sm font-medium text-red-500 hover:underline"
        >
          Check another ID
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label htmlFor="cert-id" className="text-sm font-medium text-neutral-300">
        Certificate ID
      </label>
      <input
        id="cert-id"
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="NXL-0001"
        maxLength={20}
        required
        className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-white placeholder-neutral-600 outline-none focus:border-red-600"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-red-600 px-5 py-3 font-bold transition hover:bg-red-500 disabled:opacity-50"
      >
        {loading ? "Checking…" : "Verify"}
      </button>
    </form>
  );
}