"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createPet } from "../pet-crud";
import { Navbar } from "@/components/Navbar";

export default function NovoPetPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [species, setSpecies] = useState("Cachorro");
  const [ageMonths, setAgeMonths] = useState("");
  const [description, setDescription] = useState("");

  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function onSubmitPet(event: React.FormEvent) {
    event.preventDefault();
    setErro("");
    setSalvando(true);

    const resultado = await createPet(
      name,
      species,
      Number(ageMonths),
      description
    );

    setSalvando(false);

    if (!resultado.sucesso) {
      setErro(resultado.erro || "Erro ao cadastrar pet.");
      return;
    }

    router.push("/meus-pets");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <Navbar />
      <main className="py-8 px-4">
      <div className="max-w-xl mx-auto">
        <div className="mb-6">
          <Link
            href="/meus-pets"
            className="text-sm text-stone-400 hover:text-rose-400 transition"
          >
            ← Voltar para Meus Pets
          </Link>
          <h1 className="text-2xl font-bold text-stone-100 mt-2">
            Cadastrar Novo Pet
          </h1>
          <p className="text-sm text-stone-400">
            Preencha os dados do animalzinho para disponibilizá-lo para adoção.
          </p>
        </div>

        <form
          onSubmit={onSubmitPet}
          className="bg-stone-900 p-6 rounded-xl border border-stone-800 space-y-4"
        >
          {erro && (
            <div className="p-3 rounded-lg bg-rose-500/10 text-rose-400 text-sm border border-rose-500/30">
              {erro}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-stone-300 mb-1">
              Nome do Pet *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Thor"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg bg-stone-950 border border-stone-700 px-3 py-2 text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-300 mb-1">
                Espécie *
              </label>
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                className="w-full rounded-lg bg-stone-950 border border-stone-700 px-3 py-2 text-stone-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
              >
                <option value="Cachorro">Cachorro</option>
                <option value="Gato">Gato</option>
                <option value="Outro">Outro</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-300 mb-1">
                Idade (em meses) *
              </label>
              <input
                type="number"
                min={0}
                required
                placeholder="Ex: 6"
                value={ageMonths}
                onChange={(e) => setAgeMonths(e.target.value)}
                className="w-full rounded-lg bg-stone-950 border border-stone-700 px-3 py-2 text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-300 mb-1">
              Descrição *
            </label>
            <textarea
              rows={4}
              required
              placeholder="Conte sobre o temperamento, vacinas, porte e cuidados do pet..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg bg-stone-950 border border-stone-700 px-3 py-2 text-stone-100 placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-800">
            <Link
              href="/meus-pets"
              className="px-4 py-2 rounded-lg bg-stone-800 text-stone-200 hover:bg-stone-700 transition"
            >
              Cancelar
            </Link>
            <button
              type="submit"
              disabled={salvando}
              className="px-5 py-2 rounded-lg bg-rose-500 text-white font-medium hover:bg-rose-600 disabled:opacity-50 transition cursor-pointer"
            >
              {salvando ? "Cadastrando..." : "Cadastrar Pet"}
            </button>
          </div>
        </form>
      </div>
      </main>
    </div>
  );
}
