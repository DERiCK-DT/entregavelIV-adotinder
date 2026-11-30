"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { sendMatch } from "@/app/interesses/actions";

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
    <div className="space-y-10">

      {!started ? (
        <>
          <section
            className="relative isolate grid overflow-hidden rounded-[32px] border border-brand-primary-light bg-brand-surface shadow-sm lg:grid-cols-[1.05fr_0.95fr]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 84% 16%, var(--color-blue-light), transparent 32%), radial-gradient(circle at 10% 100%, var(--color-pink-light), transparent 35%)",
            }}
          >
            <div className="relative z-10 flex flex-col items-start justify-center p-7 sm:p-10 lg:p-14">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-brand-primary shadow-sm">
                <span aria-hidden="true">🐾</span>
                Adoção com carinho
              </p>
              <h1 className="max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Seu próximo melhor amigo está{" "}
                <span className="text-brand-primary">por aqui.</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-brand-secondary sm:text-lg">
                Conheça animais que estão procurando um lar e encontre uma nova
                companhia para a vida.
              </p>

              <button
                type="button"
                onClick={() => setStarted(true)}
                disabled={pets.length === 0}
                className="group mt-8 inline-flex items-center gap-3 rounded-brand-button bg-brand-primary px-6 py-4 font-bold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-brand-primary-hover hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                <span>Dar match com um pet</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-brand-secondary">
                <span className="font-bold text-brand-text">
                  {pets.length} {pets.length === 1 ? "pet disponível" : "pets disponíveis"}
                </span>
                <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-brand-pink-soft sm:block" />
                <span>Sem pressa: conheça um por vez</span>
              </div>

              {pets.length === 0 && (
                <p className="mt-4 rounded-xl bg-white/75 px-4 py-3 text-sm text-brand-secondary">
                  Não há novos pets disponíveis para você agora. Volte mais tarde para conhecer novos amigos.
                </p>
              )}
            </div>

            <div className="relative flex min-h-[350px] items-center justify-center px-6 pb-10 pt-4 sm:min-h-[450px] lg:min-h-[560px] lg:px-10">
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-2xl sm:h-96 sm:w-96" />
              {pets.length > 0 ? (
                <div className="relative h-[350px] w-full max-w-[440px] sm:h-[430px]">
                  {pets.slice(0, 3).map((pet, index) => {
                    const position =
                      index === 0
                        ? "left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
                        : index === 1
                          ? "right-0 top-[8%] z-20 rotate-[8deg] scale-90"
                          : "bottom-[4%] left-0 z-10 -rotate-[8deg] scale-90";
                    const floatClass =
                      index === 0 ? "ado-pet-float" : "ado-pet-float-delayed";

                    return (
                      <article
                        key={pet.id}
                        className={[
                          "absolute h-[285px] w-[225px] overflow-hidden rounded-[28px] border-4 border-white bg-brand-pink-light shadow-xl transition-transform sm:h-[360px] sm:w-[285px]",
                          position,
                          floatClass,
                        ].join(" ")}
                      >
                        {pet.photoUrl ? (
                          <Image
                            src={pet.photoUrl}
                            alt={"Foto de " + pet.name}
                            fill
                            sizes="(max-width: 640px) 225px, 285px"
                            className="object-cover"
                            quality={90}
                            priority={index === 0}
                          />
                        ) : (
                          <div
                            className="flex h-full items-center justify-center bg-brand-blue-light text-7xl"
                            aria-hidden="true"
                          >
                            {getAnimalEmoji(pet.species)}
                          </div>
                        )}
                        <div
                          className="absolute inset-x-0 bottom-0 px-4 pb-4 pt-12 text-white"
                          style={{
                            backgroundImage:
                              "linear-gradient(to top, rgb(0 0 0 / 75%), transparent)",
                          }}
                        >
                          <p className="text-xl font-extrabold">{pet.name}</p>
                          <p className="text-sm text-white/90">{pet.species}</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="ado-pet-float relative flex h-64 w-64 items-center justify-center rounded-full border border-white/80 bg-white/60 text-8xl shadow-lg sm:h-80 sm:w-80">
                  <span aria-hidden="true">🐾</span>
                  <span className="absolute right-6 top-10 text-4xl" aria-hidden="true">✨</span>
                  <span className="absolute bottom-9 left-7 text-4xl" aria-hidden="true">💗</span>
                </div>
              )}
            </div>
          </section>

          <section className="grid gap-4 sm:grid-cols-3" aria-label="Como funciona">
            {[
              { icon: "🐶", title: "Conheça", text: "Veja os pets disponíveis, um de cada vez." },
              { icon: "💗", title: "Dê match", text: "Mostre interesse no animal que tocou seu coração." },
              { icon: "🏡", title: "Transforme vidas", text: "Converse com quem cuida do pet sobre a adoção." },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-brand-card border border-brand-primary-light bg-brand-surface/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                <h2 className="mt-3 font-bold">{item.title}</h2>
                <p className="mt-1 text-sm leading-6 text-brand-secondary">{item.text}</p>
              </article>
            ))}
          </section>
        </>
      ) : currentPet ? (
        <section key={currentPet.id} className="ado-card-enter mx-auto max-w-3xl">
          <div className="mb-4 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-primary">
              Seu próximo encontro
            </p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Um match pode mudar duas vidas
            </h1>
          </div>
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
                  sizes="(max-width: 768px) 100vw, 384px"
                  className="object-cover"
                  quality={90}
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
