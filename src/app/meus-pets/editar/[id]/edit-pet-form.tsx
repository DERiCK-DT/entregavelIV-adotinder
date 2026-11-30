"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { editPet, deletePet } from "../../pet-crud";

interface EditPetFormProps {
  id: number;
  initialName: string;
  initialSpecies: string;
  initialAgeMonths: number;
  initialDescription: string;
  initialAvailable: boolean;
}

export default function EditPetForm({
  id,
  initialName,
  initialSpecies,
  initialAgeMonths,
  initialDescription,
  initialAvailable,
}: EditPetFormProps) {
  const router = useRouter();

  const [name, setName] = useState(initialName);
  const [species, setSpecies] = useState(initialSpecies);
  const [ageMonths, setAgeMonths] = useState(String(initialAgeMonths));
  const [description, setDescription] = useState(initialDescription);
  const [available, setAvailable] = useState(initialAvailable);

  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);

  async function onSubmitPet(event: React.FormEvent) {
    event.preventDefault();
    setErro("");
    setSalvando(true);

    const resultado = await editPet(
      id,
      name,
      species,
      Number(ageMonths),
      description,
      available
    );

    setSalvando(false);

    if (!resultado.sucesso) {
      setErro(resultado.erro || "Erro ao atualizar pet.");
      return;
    }

    router.push("/meus-pets");
    router.refresh();
  }

  async function onDeletePet() {
    const confirmou = window.confirm(
      `Tem certeza que deseja excluir "${name}"? Essa ação não pode ser desfeita.`
    );

    if (!confirmou) return;

    setErro("");
    setExcluindo(true);

    const resultado = await deletePet(id);

    setExcluindo(false);

    if (!resultado.sucesso) {
      setErro(resultado.erro || "Erro ao excluir pet.");
      return;
    }

    router.push("/meus-pets");
    router.refresh();
  }

  return (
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
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg bg-stone-950 border border-stone-700 px-3 py-2 text-stone-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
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
            value={ageMonths}
            onChange={(e) => setAgeMonths(e.target.value)}
            className="w-full rounded-lg bg-stone-950 border border-stone-700 px-3 py-2 text-stone-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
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
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-lg bg-stone-950 border border-stone-700 px-3 py-2 text-stone-100 focus:outline-none focus:ring-2 focus:ring-rose-500"
        />
      </div>

      <div className="flex items-center gap-2 pt-1">
        <input
          id="available"
          type="checkbox"
          checked={available}
          onChange={(e) => setAvailable(e.target.checked)}
          className="h-4 w-4 rounded border-stone-700 bg-stone-950 text-rose-500 focus:ring-rose-500"
        />
        <label htmlFor="available" className="text-sm text-stone-300">
          Disponível para adoção
        </label>
      </div>

      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-stone-800">
        <button
          type="button"
          onClick={onDeletePet}
          disabled={salvando || excluindo}
          className="w-full sm:w-auto px-4 py-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/30 font-medium hover:bg-red-500/20 disabled:opacity-50 transition cursor-pointer"
        >
          {excluindo ? "Excluindo..." : "Excluir Pet"}
        </button>

        <div className="flex w-full sm:w-auto items-center justify-end gap-3">
          <Link
            href="/meus-pets"
            className="px-4 py-2 rounded-lg bg-stone-800 text-stone-200 hover:bg-stone-700 transition"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={salvando || excluindo}
            className="px-5 py-2 rounded-lg bg-rose-500 text-white font-medium hover:bg-rose-600 disabled:opacity-50 transition cursor-pointer"
          >
            {salvando ? "Salvando..." : "Salvar Alterações"}
          </button>
        </div>
      </div>
    </form>
  );
}