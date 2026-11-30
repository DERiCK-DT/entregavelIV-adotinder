"use client";

import { useEffect, useState, useTransition } from "react";
import Image from "next/image";
import { sendMatch } from "@/app/interesses/actions";
import { AdoPetSticker, type StickerKind } from "@/components/AdoPetSticker";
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

function getAnimalSticker(species: string): StickerKind {
  const value = species.toLowerCase();
  if (value.includes("gato") || value.includes("cat")) return "cat";
  if (value.includes("coelho")) return "rabbit";
  if (value.includes("ave") || value.includes("pássaro")) return "bird";
  if (
    value.includes("cachorro") ||
    value.includes("cão") ||
    value.includes("dog")
  ) {
    return "dog";
  }
  return "paw";
}

export function MatchPetBrowser({ pets }: { pets: PetForMatch[] }) {
  const [remainingPets, setRemainingPets] = useState(pets);
  const [passedIds, setPassedIds] = useState<number[]>([]);
  const [matchedCount, setMatchedCount] = useState(0);
  const [started, setStarted] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [isPending, startTransition] = useTransition();
  const currentPet = remainingPets[0];
  const previewPet = pets.length > 0 ? pets[previewIndex % pets.length] : null;

  useEffect(() => {
    if (started || pets.length < 2) return;

    const timer = window.setInterval(() => {
      setPreviewIndex((index) => (index + 1) % pets.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [pets.length, started]);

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
                <span className="relative inline-block h-6 w-6 shrink-0 overflow-hidden">
                  <Image
                    src="/simbAdoPet.png"
                    alt=""
                    width={60}
                    height={40}
                    unoptimized
                    className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
                  />
                </span>
                Adoção com carinho
              </p>
              <h1 className="max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Todo pet merece{" "}
                <span className="text-brand-primary">
                  um lar cheio de amor.
                </span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-brand-secondary sm:text-lg">
                Bem-vindo ao AdoPet. Conheça animais que estão procurando uma
                família e encontre uma nova companhia para a vida.
              </p>

              <button
                type="button"
                onClick={() => setStarted(true)}
                disabled={pets.length === 0}
                className="group mt-8 inline-flex items-center gap-3 rounded-brand-button bg-brand-primary px-6 py-4 font-bold text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-brand-primary-hover hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                <span>Conhecer pets disponíveis</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-brand-secondary">
                <span className="font-bold text-brand-text">
                  {pets.length}{" "}
                  {pets.length === 1 ? "pet disponível" : "pets disponíveis"}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-1 w-1 rounded-full bg-brand-pink-soft sm:block"
                />
                <span>Sem pressa: conheça um por vez</span>
              </div>

              {pets.length === 0 && (
                <p className="mt-4 rounded-xl bg-white/75 px-4 py-3 text-sm text-brand-secondary">
                  Não há novos pets disponíveis para você agora. Volte mais
                  tarde para conhecer novos amigos.
                </p>
              )}
            </div>

            <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden px-4 pb-8 pt-2 sm:min-h-[500px] sm:px-8 lg:min-h-[600px]">
              <div className="pointer-events-none absolute inset-6 rounded-full bg-white/45 blur-3xl" />
              <div className="relative flex h-[340px] w-full max-w-[500px] items-end justify-center sm:h-[460px]">
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 left-1/2 h-12 w-[95%] -translate-x-1/2 rounded-[50%] bg-brand-primary-light/70 blur-md"
                />

                <svg
                  aria-label="Ilustração da fachada acolhedora do espaço de adoção AdoPet"
                  role="img"
                  viewBox="0 0 390 390"
                  className="relative z-10 h-[92%] w-[78%] max-w-[350px] drop-shadow-xl"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M28 147 195 55l167 92v19H28z" fill="#B96F89" />
                  <path d="M44 160h302v207H44z" fill="#fff" />
                  <path d="M29 145h332v24H29z" rx="8" fill="#EAB6C7" />
                  <path d="M67 191h86v88H67z" rx="8" fill="#DCEBF4" />
                  <path d="M237 191h86v88h-86z" rx="8" fill="#DCEBF4" />
                  <path
                    d="M109 191v88m-42-44h86m126-44v88m-42-44h86"
                    stroke="#fff"
                    strokeWidth="8"
                  />
                  <path d="M162 246a33 33 0 0 1 66 0v121h-66z" fill="#F7DDE5" />
                  <circle cx="214" cy="307" r="4" fill="#B96F89" />
                  <path d="M149 129h92v45h-92z" rx="12" fill="#FAF6F3" />
                  <text
                    x="195"
                    y="148"
                    textAnchor="middle"
                    fill="#B96F89"
                    fontSize="11"
                    fontWeight="800"
                    fontFamily="sans-serif"
                  >
                    AdoPet
                  </text>
                  <text
                    x="195"
                    y="163"
                    textAnchor="middle"
                    fill="#806B74"
                    fontSize="7"
                    fontWeight="600"
                    fontFamily="sans-serif"
                  >
                    UM LAR, MUITO AMOR
                  </text>
                  <path
                    d="M52 367h286"
                    stroke="#648B70"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M25 365c0-22 12-34 24-34s24 12 24 34m268 0c0-22 12-34 24-34s24 12 24 34"
                    fill="#648B70"
                  />
                  <circle cx="49" cy="326" r="14" fill="#A9CDE2" />
                  <circle cx="341" cy="326" r="14" fill="#EAB6C7" />
                  <path
                    d="M81 321c-12-13-28 2-2 22 26-20 10-35 2-22Zm226 0c-12-13-28 2-2 22 26-20 10-35 2-22Z"
                    fill="#B96F89"
                  />
                </svg>

                {previewPet ? (
                  <article
                    key={previewPet.id}
                    className="ado-pet-presentation absolute bottom-8 left-0 z-20 h-[205px] w-[160px] overflow-hidden rounded-[24px] border-4 border-white bg-brand-pink-light shadow-2xl sm:bottom-12 sm:left-2 sm:h-[260px] sm:w-[205px]"
                  >
                    {previewPet.photoUrl ? (
                      <Image
                        src={previewPet.photoUrl}
                        alt={`Foto de ${previewPet.name}`}
                        fill
                        sizes="(max-width: 640px) 160px, 205px"
                        className="object-cover"
                        quality={90}
                        priority={previewIndex === 0}
                      />
                    ) : (
                      <div
                        className="flex h-full items-center justify-center bg-brand-blue-light text-6xl"
                        aria-hidden="true"
                      >
                        <AdoPetSticker
                          kind={getAnimalSticker(previewPet.species)}
                          className="h-12 w-12 text-brand-primary"
                        />
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-3 pt-10 text-white">
                      <p className="truncate text-lg font-extrabold">
                        {previewPet.name}
                      </p>
                      <p className="text-xs text-white/90">
                        Esperando por uma família
                      </p>
                    </div>
                  </article>
                ) : (
                  <div className="absolute bottom-12 left-0 z-20 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-brand-blue-light shadow-xl">
                    <AdoPetSticker
                      kind="paw"
                      className="h-10 w-10 text-brand-primary"
                    />
                  </div>
                )}

                <span className="absolute right-1 top-10 z-20 text-brand-primary">
                  <AdoPetSticker kind="heart" className="h-7 w-7" />
                </span>
                <span className="absolute left-1/3 top-2 z-20 text-brand-primary">
                  <AdoPetSticker
                    kind="sparkle"
                    className="h-6 w-6 text-brand-primary"
                  />
                </span>
              </div>
            </div>
          </section>

          <section
            className="grid gap-4 sm:grid-cols-3"
            aria-label="Como funciona"
          >
            {[
              {
                icon: "dog",
                title: "Conheça",
                text: "Veja os pets disponíveis, um de cada vez.",
              },
              {
                icon: "heart",
                title: "Dê match",
                text: "Mostre interesse no animal que tocou seu coração.",
              },
              {
                icon: "home",
                title: "Transforme vidas",
                text: "Converse com quem cuida do pet sobre a adoção.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="group rounded-brand-card border border-brand-primary-light bg-brand-surface/80 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                {item.icon === "dog" ? (
                  <span className="relative inline-block h-9 w-9 shrink-0 overflow-hidden">
                    <Image
                      src="/dog_rosa.png"
                      alt=""
                      width={54}
                      height={40}
                      unoptimized
                      className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 group-hover:scale-105"
                    />
                  </span>
                ) : (
                  <AdoPetSticker
                    kind={item.icon as StickerKind}
                    className="h-9 w-9 text-brand-primary transition-colors duration-200 group-hover:text-brand-primary-hover"
                  />
                )}
                <h2 className="mt-3 font-bold">{item.title}</h2>
                <p className="mt-1 text-sm leading-6 text-brand-secondary">
                  {item.text}
                </p>
              </article>
            ))}
          </section>
        </>
      ) : currentPet ? (
        <section
          key={currentPet.id}
          className="ado-card-enter mx-auto max-w-3xl"
        >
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
                    <AdoPetSticker
                      kind={getAnimalSticker(currentPet.species)}
                      className="h-16 w-16 text-brand-primary"
                    />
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
                <BotaoPassar aoClicar={passPet} desabilitado={isPending} />
                <BotaoCurtir
                  aoClicar={matchPet}
                  desabilitado={isPending}
                  carregando={isPending}
                  texto="Dar Match"
                  textoCarregando="Enviando..."
                />
              </div>
              <p className="mt-4 text-center text-xs text-brand-secondary">
                Pet {pets.length - remainingPets.length + 1} de {pets.length}
              </p>
            </div>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-xl rounded-brand-card border border-brand-primary-light bg-brand-surface p-8 text-center shadow-sm">
          <div className="mb-3">
            <AdoPetSticker
              kind="heart"
              className="mx-auto h-10 w-10 text-brand-primary"
            />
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
