"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { sendMatch } from "@/app/interesses/actions";
import { BotaoPassar } from "@/components/BotaoPassar";
import { BotaoCurtir } from "@/components/BotaoCurtir";

type PetForMatch = {
  id: number;
  name: string;
  species: string;
  ageMonths: number;
  description: string;
  gender: string;
  photoUrl: string | null;
};

function getAge(ageMonths: number) {
  if (ageMonths < 1) return "Menos de 1 mês";
  if (ageMonths < 12)
    return `${ageMonths} ${ageMonths === 1 ? "mês" : "meses"}`;

  const years = Math.floor(ageMonths / 12);
  const months = ageMonths % 12;
  const yearLabel = years === 1 ? "ano" : "anos";

  return months > 0
    ? `${years} ${yearLabel} e ${months} ${months === 1 ? "mês" : "meses"}`
    : `${years} ${yearLabel}`;
}

function getAnimalEmoji(species: string) {
  const value = species.toLowerCase();
  if (value.includes("gato") || value.includes("cat")) return "🐱";
  if (value.includes("coelho")) return "🐰";
  if (value.includes("ave") || value.includes("pássaro")) return "🐦";
  if (value.includes("cachorro") || value.includes("cão") || value.includes("dog")) {
    return "🐶";
  }
  return "🐾";
}

export function MatchPetBrowser({ pets }: { pets: PetForMatch[] }) {
  const [remainingPets, setRemainingPets] = useState(pets);
  const [passedIds, setPassedIds] = useState<number[]>([]);
  const [matchedCount, setMatchedCount] = useState(0);
  const [started, setStarted] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [isPending, startTransition] = useTransition();
  const currentPet = remainingPets[0];

  function passPet() {
    if (!currentPet) return;
    setPassedIds((current) => [...current, currentPet.id]);
    setRemainingPets((current) => current.slice(1));
    setFeedback("");
  }

  function matchPet() {
    if (!currentPet) return;

    const selectedPet = currentPet;
    setFeedback("");

    startTransition(async () => {
      const result = await sendMatch(selectedPet.id);

      if (!result.success) {
        setFeedback(result.message ?? "Não foi possível enviar o interesse.");
        return;
      }

      setMatchedCount((count) => count + 1);
      setRemainingPets((current) =>
        current.filter((pet) => pet.id !== selectedPet.id),
      );
      setFeedback(`Seu interesse por ${selectedPet.name} foi enviado!`);
    });
  }

  function seePassedPetsAgain() {
    setRemainingPets(pets.filter((pet) => passedIds.includes(pet.id)));
    setPassedIds([]);
    setFeedback("");
  }

  return (
    <div className="space-y-8">
      <header className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand-primary">
          AdoPet · encontre seu novo melhor amigo
        </p>
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          Um match pode mudar duas vidas
        </h1>
        <p className="mt-3 text-brand-secondary">
          Conheça os pets disponíveis e demonstre interesse em adotar com
          carinho e responsabilidade.
        </p>
      </header>

      {!started ? (
        <section className="mx-auto max-w-xl rounded-brand-card border border-brand-primary-light bg-brand-surface p-6 text-center shadow-sm sm:p-10">
          <div className="mb-4 text-6xl" aria-hidden="true">
            🐾
          </div>
          <h2 className="text-xl font-bold">Pronto para conhecer os pets?</h2>
          <p className="mt-2 text-sm text-brand-secondary">
            Veja um animal por vez. Você pode demonstrar interesse ou passar
            para o próximo.
          </p>
          <button
            type="button"
            onClick={() => setStarted(true)}
            disabled={pets.length === 0}
            className="mt-6 rounded-brand-button bg-brand-primary px-6 py-3 font-bold text-white transition hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            Dar match com um pet
          </button>
          {pets.length === 0 && (
            <p className="mt-4 text-sm text-brand-secondary">
              Não há novos pets disponíveis para você neste momento.
            </p>
          )}
        </section>
      ) : currentPet ? (
        <section className="mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-brand-card border border-brand-primary-light bg-brand-surface shadow-md md:grid md:grid-cols-2">
            <div
              className="relative flex min-h-64 flex-col items-center justify-center overflow-hidden p-8 text-center md:min-h-96"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, var(--color-pink-light), var(--color-blue-light))",
              }}
            >
              {currentPet.photoUrl ? (
                <Image
                  src={currentPet.photoUrl}
                  alt={`Foto de ${currentPet.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <>
                  <span className="text-8xl" aria-hidden="true">
                    {getAnimalEmoji(currentPet.species)}
                  </span>
                  <p className="mt-4 rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-brand-secondary">
                    Foto não cadastrada
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-brand-pink-light px-3 py-1 text-sm font-semibold text-brand-primary-hover">
                  {currentPet.species}
                </span>
                <span className="rounded-full bg-brand-blue-light px-3 py-1 text-sm font-semibold text-brand-text">
                  {getAge(currentPet.ageMonths)}
                </span>
                {currentPet.gender !== "NOT_INFORMED" && (
                  <span className="rounded-full bg-brand-blue-light px-3 py-1 text-sm font-semibold text-brand-text">
                    {currentPet.gender === "MALE" ? "Macho" : "Fêmea"}
                  </span>
                )}
              </div>

              <h2 className="mt-4 text-3xl font-extrabold">
                {currentPet.name}
              </h2>
              <h3 className="mt-5 text-sm font-bold text-brand-primary">
                Sobre {currentPet.name}
              </h3>
              <p className="mt-2 whitespace-pre-line leading-7 text-brand-secondary">
                {currentPet.description}
              </p>

              <p
                aria-live="polite"
                className="mt-4 min-h-5 text-sm text-brand-secondary"
              >
                {feedback}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={passPet}
                  disabled={isPending}
                  className="rounded-brand-button border border-brand-primary-light px-4 py-3 font-bold text-brand-secondary transition hover:bg-brand-background disabled:opacity-50"
                >
                  Passar
                </button>
                <button
                  type="button"
                  onClick={matchPet}
                  disabled={isPending}
                  className="rounded-brand-button bg-brand-primary px-4 py-3 font-bold text-white transition hover:bg-brand-primary-hover disabled:opacity-50"
                >
                  {isPending ? "Enviando..." : "Dar Match"}
                </button>
              </div>
              <p className="mt-4 text-center text-xs text-brand-secondary">
                Pet {pets.length - remainingPets.length + 1} de {pets.length}
              </p>
            </div>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-xl rounded-brand-card border border-brand-primary-light bg-brand-surface p-8 text-center shadow-sm">
          <div className="mb-3 text-5xl" aria-hidden="true">
            💗
          </div>
          <h2 className="text-2xl font-bold">
            Você viu todos os pets por enquanto
          </h2>
          <p className="mt-2 text-brand-secondary">
            {matchedCount > 0
              ? `Você enviou ${matchedCount} pedido${matchedCount === 1 ? "" : "s"} de interesse. Os responsáveis poderão responder em Interesses.`
              : "Volte mais tarde para conhecer novos animais disponíveis."}
          </p>
          {passedIds.length > 0 && (
            <button
              type="button"
              onClick={seePassedPetsAgain}
              className="mt-6 rounded-brand-button bg-brand-primary-light px-5 py-3 font-bold text-brand-text transition hover:bg-brand-pink-soft"
            >
              Rever pets que passei
            </button>
          )}
        </section>
      )}
    </div>
  );
}
