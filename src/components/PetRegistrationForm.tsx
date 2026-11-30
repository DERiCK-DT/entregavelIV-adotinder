"use client";

import { useActionState, useState } from "react";
import { createPet } from "@/app/meus-pets/actions";

const initialState = { success: false, message: "" };

export function PetRegistrationForm() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(createPet, initialState);

  return (
    <section className="space-y-4">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="pet-registration-form"
        className="rounded-brand-button bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-primary-hover"
      >
        {open ? "Fechar cadastro" : "+ Novo Pet"}
      </button>

      {open && (
        <form
          id="pet-registration-form"
          action={formAction}
          className="grid gap-4 rounded-brand-card border border-brand-primary-light bg-brand-surface p-5 shadow-sm sm:grid-cols-2 sm:p-6"
        >
          <div className="sm:col-span-2">
            <h2 className="text-xl font-bold">Cadastrar pet para adoção</h2>
            <p className="mt-1 text-sm text-brand-secondary">
              Conte um pouco sobre o animal para ajudar a encontrar um novo lar.
            </p>
          </div>

          <label className="space-y-1 text-sm font-semibold">
            <span>Nome</span>
            <input
              name="name"
              required
              minLength={2}
              maxLength={60}
              placeholder="Ex.: Mel"
              className="w-full rounded-brand-input border border-brand-pink-soft bg-brand-background px-3 py-2 font-normal outline-none focus:border-brand-primary"
            />
          </label>

          <label className="space-y-1 text-sm font-semibold">
            <span>Espécie</span>
            <select
              name="species"
              required
              defaultValue=""
              className="w-full rounded-brand-input border border-brand-pink-soft bg-brand-background px-3 py-2 font-normal outline-none focus:border-brand-primary"
            >
              <option value="" disabled>Selecione</option>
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
                placeholder="Ex.: 2"
                className="w-full rounded-brand-input border border-brand-pink-soft bg-brand-background px-3 py-2 font-normal outline-none focus:border-brand-primary"
              />
            </label>
            <label className="space-y-1 text-sm font-semibold">
              <span>Unidade</span>
              <select
                name="ageUnit"
                defaultValue="years"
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
              defaultValue="NOT_INFORMED"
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
              placeholder="Conte sobre o pet, seu jeito e os cuidados que precisa."
              className="w-full resize-y rounded-brand-input border border-brand-pink-soft bg-brand-background px-3 py-2 font-normal outline-none focus:border-brand-primary"
            />
          </label>

          <label className="space-y-1 text-sm font-semibold sm:col-span-2">
            <span>Foto principal</span>
            <input
              name="photo"
              type="file"
              required
              accept="image/jpeg,image/png,image/webp"
              className="block w-full rounded-brand-input border border-brand-pink-soft bg-brand-background p-2 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-primary-light file:px-3 file:py-2 file:font-semibold file:text-brand-text"
            />
            <span className="block text-xs font-normal text-brand-secondary">
              JPG, PNG ou WebP, até 900 KB.
            </span>
          </label>

          {state.message && (
            <p
              role="status"
              className={`sm:col-span-2 rounded-lg p-3 text-sm ${
                state.success
                  ? "bg-brand-success/10 text-brand-success"
                  : "bg-brand-error/10 text-brand-error"
              }`}
            >
              {state.message}
            </p>
          )}

          <div className="flex gap-3 sm:col-span-2">
            <button
              type="submit"
              disabled={pending}
              className="rounded-brand-button bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-primary-hover disabled:cursor-wait disabled:opacity-60"
            >
              {pending ? "Salvando..." : "Cadastrar pet"}
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-brand-button border border-brand-primary-light px-5 py-3 text-sm font-semibold text-brand-secondary hover:bg-brand-background"
            >
              Cancelar
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
