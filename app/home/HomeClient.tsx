"use client";

import useSWR from "swr";
import { getPillars, Pillar } from "../../services/api";

const fetcher = () => getPillars();

export default function HomeClient() {
  const { data: pillars, isLoading, error, mutate } = useSWR<Pillar[]>(
    "pillars",
    fetcher,
    { dedupingInterval: 5 * 60 * 1000 }
  );

  return (
    <main>
      <section className="px-10 py-20 text-center border-b">
        <h1 className="text-5xl font-bold mb-6">
          Pilotez votre capital humain avec TalentMind
        </h1>

        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
          Cabinet spécialisé en conseil RH, stratégie du capital humain
          et solutions innovantes basées sur l’intelligence artificielle.
        </p>

        <div className="flex justify-center gap-4">
          <a
            href="/contact"
            className="bg-white text-black px-6 py-3 hover:bg-gray-200 transition"
          >
            Demander une démo
          </a>
          <a
            href="/contact"
            className="border border-white px-6 py-3 hover:bg-white hover:text-black transition"
          >
            Parler à un expert
          </a>
        </div>

        <div className="mt-6">
          <button
            onClick={() => mutate()}
            className="text-sm text-gray-400 hover:text-white underline"
          >
            Refresh données
          </button>
        </div>
      </section>

      <section className="px-10 py-16 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">
          À propos de TalentMind
        </h2>
        <p className="text-gray-400">
          TalentMind accompagne les entreprises dans la définition
          et le pilotage de leur stratégie RH grâce à une expertise
          métier forte et des solutions digitales intelligentes.
        </p>
      </section>

      <section className="px-10 py-16 bg-neutral-900">
        <div className="flex items-center justify-between max-w-6xl mx-auto mb-8">
          <h2 className="text-3xl font-bold">Nos piliers</h2>
          {isLoading && <span className="text-sm text-gray-400">Chargement...</span>}
          {error && <span className="text-sm text-red-400">Erreur</span>}
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {(pillars || []).map((p) => (
            <div
              key={p.title}
              className="border p-6 hover:bg-neutral-800 transition"
            >
              <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
              <p className="text-gray-400">{p.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
