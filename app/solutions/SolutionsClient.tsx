"use client";

import useSWR from "swr";
import { getSolutions, SolutionBlock } from "../../services/api";

const fetcher = () => getSolutions();

export default function SolutionsClient() {
  const { data, isLoading, error, mutate } = useSWR<SolutionBlock[]>(
    "solutions",
    fetcher,
    { dedupingInterval: 5 * 60 * 1000 }
  );

  return (
    <main className="p-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Nos Solutions</h1>

        <button
          onClick={() => mutate()}
          className="text-sm text-gray-400 hover:text-white underline"
        >
          Refresh
        </button>
      </div>

      {isLoading && <p className="text-gray-400">Chargement...</p>}
      {error && <p className="text-red-400">Erreur de chargement</p>}

      <div className="grid md:grid-cols-3 gap-6">
        {(data || []).map((block) => (
          <div
            key={block.title}
            className="border p-6 hover:bg-neutral-800 transition"
          >
            <h2 className="text-xl font-semibold mb-3">
              {block.title}
            </h2>

            <ul className="list-disc ml-6 space-y-2 text-gray-300">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}
