"use client";

import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { editPet, deletePet, type ActionState } from "../../pet-crud";

interface EditPetFormProps {
  id: number;
  initialName: string;
  initialSpecies: string;
  initialAgeMonths: number;
  initialGender: string;
  initialDescription: string;
  initialAvailable: boolean;
  initialPhotoUrl: string | null;
}

const initialState: ActionState = { success: false, message: "" };

export default function EditPetForm({
  id,
  initialName,
  initialSpecies,
  initialAgeMonths,
  initialGender,
  initialDescription,
  initialAvailable,
  initialPhotoUrl,
}: EditPetFormProps) {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(editPet, initialState);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Se a idade for múltiplo exato de 12 (e > 0), exibe em anos; caso contrário, em meses
  const isExactYears = initialAgeMonths > 0 && initialAgeMonths % 12 === 0;
  const defaultAgeValue = isExactYears ? initialAgeMonths / 12 : initialAgeMonths;
  const defaultAgeUnit = isExactYears ? "years" : "months";

  async function handleDelete() {
    const confirmed = window.confirm(
      `Tem certeza que deseja excluir "${initialName}"? Essa ação não pode ser desfeita.`
    );

    if (!confirmed) return;

    setDeleteError("");
    setDeleting(true);

    const result = await deletePet(id);

    setDeleting(false);

    if (!result.success) {
      setDeleteError(result.message || "Erro ao excluir pet.");
      return;
    }

    router.push("/meus-pets");
    router.refresh();
  }

  const feedbackMessage = deleteError || state.message;

  return (
    <form
      action={formAction}
      className="grid gap-4 rounded-brand-card border border-brand-primary-light bg-brand-surface p-5 shadow-sm sm:grid-cols-2 sm:p-6"
    >
      <input type="hidden" name="id" value={id} />

      <div className="sm:col-span-2">
        <h2 className="text-xl font-bold">Dados do pet</h2>
        <p className="mt-1 text-sm text-brand-secondary">
          Mantenha os dados atualizados para facilitar a adoção.
        </p>
      </div>

      <label className="space-y-1 text-sm font-semibold">
        <span>Nome</span>
        <input
          name="name"
          required
          minLength={2}
          maxLength={60}
          defaultValue={initialName}
          placeholder="Ex.: Mel"
          className="w-full rounded-brand-input border border-brand-pink-soft bg-brand-background px-3 py-2 font-normal outline-none focus:border-brand-primary"
        />
      </label>

      <label className="space-y-1 text-sm font-semibold">
        <span>Espécie</span>
        <select
          name="species"
          required
          defaultValue={initialSpecies}
          className="w-full rounded-brand-input border border-brand-pink-soft bg-brand-background px-3 py-2 font-normal outline-none focus:border-brand-primary"
        >
          <option value="" disabled>
            Selecione
          </option>
          <option value="Cachorro">Cachorro</option>
          <option value="Gato">Gato</option>
          <option value="Outro">Outro</option>
        </select>
      </label>

      <div className="grid grid-cols-[1fr_140px] gap-3">
        <label className="space-y-1 text-sm font-semibold">
          <span>Idade</span>
          <input
            name="ageValue"
            type="number"
            required
            min={0}
            max={600}
            step={1}
            defaultValue={defaultAgeValue}
            placeholder="Ex.: 2"
            className="w-full rounded-brand-input border border-brand-pink-soft bg-brand-background px-3 py-2 font-normal outline-none focus:border-brand-primary"
          />
        </label>
        <label className="space-y-1 text-sm font-semibold">
          <span>Unidade</span>
          <select
            name="ageUnit"
            defaultValue={defaultAgeUnit}
            className="w-full rounded-brand-input border border-brand-pink-soft bg-brand-background px-3 py-2 font-normal outline-none focus:border-brand-primary"
          >
            <option value="months">Meses</option>
            <option value="years">Anos</option>
          </select>
        </label>
      </div>

      <label className="space-y-1 text-sm font-semibold">
        <span>Sexo</span>
        <select
          name="gender"
          required
          defaultValue={initialGender}
          className="w-full rounded-brand-input border border-brand-pink-soft bg-brand-background px-3 py-2 font-normal outline-none focus:border-brand-primary"
        >
          <option value="NOT_INFORMED">Não informado</option>
          <option value="MALE">Macho</option>
          <option value="FEMALE">Fêmea</option>
        </select>
      </label>

      <label className="space-y-1 text-sm font-semibold sm:col-span-2">
        <span>Descrição</span>
        <textarea
          name="description"
          required
          minLength={5}
          maxLength={1000}
          rows={4}
          defaultValue={initialDescription}
          placeholder="Conte sobre o pet, seu jeito e os cuidados que precisa."
          className="w-full resize-y rounded-brand-input border border-brand-pink-soft bg-brand-background px-3 py-2 font-normal outline-none focus:border-brand-primary"
        />
      </label>

      <div className="space-y-2 text-sm font-semibold sm:col-span-2">
        <label htmlFor="photo" className="block">
          <span>Foto principal (opcional)</span>
        </label>

        {initialPhotoUrl && (
          <div className="flex items-center gap-3 rounded-brand-input border border-brand-pink-soft bg-brand-background p-2">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-brand-pink-light">
              <Image
                src={initialPhotoUrl}
                alt={`Foto atual de ${initialName}`}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <span className="text-xs font-normal text-brand-secondary">
              Foto atual mantida caso nenhum novo arquivo seja enviado.
            </span>
          </div>
        )}

        <input
          id="photo"
          name="photo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="block w-full rounded-brand-input border border-brand-pink-soft bg-brand-background p-2 text-sm font-normal file:mr-3 file:rounded-lg file:border-0 file:bg-brand-primary-light file:px-3 file:py-2 file:font-semibold file:text-brand-text"
        />
        <span className="block text-xs font-normal text-brand-secondary">
          JPG, PNG ou WebP, até 900 KB.
        </span>
      </div>

      <label className="flex cursor-pointer items-center gap-2 pt-1 text-sm font-semibold sm:col-span-2">
        <input
          name="available"
          type="checkbox"
          defaultChecked={initialAvailable}
          className="h-4 w-4 rounded border-brand-pink-soft text-brand-primary focus:ring-brand-primary"
        />
        <span>Disponível para adoção</span>
      </label>

      {feedbackMessage && (
        <p
          role="status"
          className={`rounded-lg p-3 text-sm sm:col-span-2 ${
            state.success && !deleteError
              ? "bg-brand-success/10 text-brand-success"
              : "bg-brand-error/10 text-brand-error"
          }`}
        >
          {feedbackMessage}
        </p>
      )}

      <div className="flex flex-col-reverse justify-between gap-3 border-t border-brand-primary-light pt-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={handleDelete}
          disabled={pending || deleting}
          className="rounded-brand-button border border-brand-error/30 bg-brand-error/10 px-5 py-3 text-sm font-semibold text-brand-error transition hover:bg-brand-error/20 disabled:cursor-wait disabled:opacity-60"
        >
          {deleting ? "Excluindo..." : "Excluir pet"}
        </button>

        <div className="flex flex-wrap justify-end gap-3">
          <Link
            href="/meus-pets"
            className="rounded-brand-button border border-brand-primary-light px-5 py-3 text-center text-sm font-semibold text-brand-secondary transition hover:bg-brand-background"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={pending || deleting}
            className="rounded-brand-button bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-primary-hover disabled:cursor-wait disabled:opacity-60"
          >
            {pending ? "Salvando..." : "Salvar alterações"}
          </button>
        </div>
      </div>
    </form>
  );
}