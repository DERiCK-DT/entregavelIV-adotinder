"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { AdoPetSticker, type StickerKind } from "@/components/AdoPetSticker";
import { BotaoPassar } from "@/components/BotaoPassar";
import { BotaoCurtir } from "@/components/BotaoCurtir";
// Ajuste os nomes das Server Actions caso já existam em @/app/interesses/actions
import { respondToInterest, cancelInterest } from "@/app/interesses/actions";

type PetSummary = {
  id: number;
  name: string;
  species: string;
  ageMonths: number;
  gender: string;
  photoUrl: string | null;
};

type ReceivedInterest = {
  id: number;
  status: string; // ex: "PENDING" | "ACCEPTED" | "REJECTED"
  user: {
    id: number;
    username: string;
  };
  pet: PetSummary;
};

type SentInterest = {
  id: number;
  status: string;
  pet: PetSummary & {
    owner: {
      username: string;
    };
  };
};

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

function getStatusBadge(status: string) {
  switch (status) {
    case "ACCEPTED":
      return {
        label: "Match aceito!",
        classes: "bg-emerald-100 text-emerald-800",
      };
    case "REJECTED":
      return {
        label: "Recusado",
        classes: "bg-brand-pink-light text-brand-primary-hover",
      };
    default:
      return {
        label: "Aguardando resposta",
        classes: "bg-brand-blue-light text-brand-text",
      };
  }
}

export function InteressesBrowser({
  receivedInterests,
  sentInterests,
}: {
  receivedInterests: ReceivedInterest[];
  sentInterests: SentInterest[];
}) {
  const [received, setReceived] = useState(receivedInterests);
  const [sent, setSent] = useState(sentInterests);
  const [feedback, setFeedback] = useState("");
  const [isPending, startTransition] = useTransition();

  const pendingReceived = received.filter((item) => item.status === "PENDING");
  const resolvedReceived = received.filter((item) => item.status !== "PENDING");
  const currentInterest = pendingReceived[0];

  function handleDecision(decision: "ACCEPTED" | "REJECTED") {
    if (!currentInterest) return;

    const target = currentInterest;
    setFeedback("");

    startTransition(async () => {
      const result = await respondToInterest(target.id, decision);

      if (!result.success) {
        setFeedback(result.message ?? "Não foi possível atualizar o pedido.");
        return;
      }

      setReceived((current) =>
        current.map((item) =>
          item.id === target.id ? { ...item, status: decision } : item,
        ),
      );

      setFeedback(
        decision === "ACCEPTED"
          ? `Você aceitou o interesse de @${target.user.username} por ${target.pet.name}!`
          : `Pedido de @${target.user.username} recusado.`,
      );
    });
  }

  function handleCancelSent(interestId: number) {
    setFeedback("");

    startTransition(async () => {
      const result = await cancelInterest(interestId);

      if (!result.success) {
        setFeedback(result.message ?? "Não foi possível cancelar o interesse.");
        return;
      }

      setSent((current) => current.filter((item) => item.id !== interestId));
    });
  }

  return (
    <div className="space-y-12">
      {/* Cabeçalho */}
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-primary">
          Conexões e Adoções
        </p>
        <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">
          Interesses e Matches
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-brand-secondary">
          Avalie um por um quem quer adotar seus pets e acompanhe os pedidos que
          você enviou.
        </p>
      </div>

      {/* Feed estilo Tinder para pedidos recebidos pendentes */}
      <section className="mx-auto max-w-3xl">
        <h2 className="mb-4 text-lg font-extrabold">
          Pedidos recebidos ({pendingReceived.length} pendente
          {pendingReceived.length === 1 ? "" : "s"})
        </h2>

        {currentInterest ? (
          <div
            key={currentInterest.id}
            className="ado-card-enter overflow-hidden rounded-brand-card border border-brand-primary-light bg-brand-surface shadow-md md:grid md:grid-cols-2"
          >
            {/* Lado esquerdo: Foto do seu pet que recebeu o interesse */}
            <div
              className="relative flex min-h-64 flex-col items-center justify-center overflow-hidden p-8 text-center md:min-h-88"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, var(--color-pink-light), var(--color-blue-light))",
              }}
            >
              {currentInterest.pet.photoUrl ? (
                <Image
                  src={currentInterest.pet.photoUrl}
                  alt={`Foto de ${currentInterest.pet.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 384px"
                  className="object-cover"
                  quality={90}
                />
              ) : (
                <AdoPetSticker
                  kind={getAnimalSticker(currentInterest.pet.species)}
                  className="h-16 w-16 text-brand-primary"
                />
              )}
            </div>

            {/* Lado direito: Quem quer adotar + botões estilo Tinder */}
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-brand-pink-light px-3 py-1 text-sm font-semibold text-brand-primary-hover">
                  Pedido de adoção
                </span>
                <span className="rounded-full bg-brand-blue-light px-3 py-1 text-sm font-semibold text-brand-text">
                  {currentInterest.pet.species}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold">
                @{currentInterest.user.username}
              </h3>
              <p className="mt-2 leading-7 text-brand-secondary">
                Demonstrou interesse em adotar{" "}
                <strong className="text-brand-text">
                  {currentInterest.pet.name}
                </strong>
                . Aceite para confirmar o match da adoção.
              </p>

              <p
                aria-live="polite"
                className="mt-4 min-h-5 text-sm text-brand-secondary"
              >
                {feedback}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <BotaoPassar
                  aoClicar={() => handleDecision("REJECTED")}
                  desabilitado={isPending}
                />
                <BotaoCurtir
                  aoClicar={() => handleDecision("ACCEPTED")}
                  desabilitado={isPending}
                  carregando={isPending}
                  texto="Aceitar Match"
                  textoCarregando="Salvando..."
                />
              </div>

              <p className="mt-4 text-center text-xs text-brand-secondary">
                Pedido 1 de {pendingReceived.length} pendentes
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-brand-card border border-brand-primary-light bg-brand-surface p-8 text-center shadow-sm">
            <AdoPetSticker
              kind="heart"
              className="mx-auto mb-3 h-10 w-10 text-brand-primary"
            />
            <h3 className="text-xl font-bold">
              Nenhum pedido pendente no momento
            </h3>
            <p className="mt-1 text-sm text-brand-secondary">
              {feedback ||
                "Quando alguém curtir um dos seus pets, o pedido aparecerá aqui."}
            </p>
          </div>
        )}
      </section>

      {/* Histórico de pedidos já respondidos */}
      {resolvedReceived.length > 0 && (
        <section className="mx-auto max-w-4xl space-y-4">
          <h2 className="text-lg font-extrabold">Pedidos já respondidos</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {resolvedReceived.map((item) => {
              const badge = getStatusBadge(item.status);
              return (
                <article
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-brand-card border border-brand-primary-light bg-brand-surface p-4 shadow-sm"
                >
                  <div>
                    <p className="font-bold">@{item.user.username}</p>
                    <p className="text-sm text-brand-secondary">
                      Pet: {item.pet.name}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${badge.classes}`}
                  >
                    {badge.label}
                  </span>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Interesses enviados pelo usuário logado */}
      <section className="mx-auto max-w-4xl space-y-4">
        <h2 className="text-lg font-extrabold">
          Pets que eu demonstrei interesse ({sent.length})
        </h2>

        {sent.length === 0 ? (
          <div className="rounded-brand-card border border-brand-primary-light bg-brand-surface p-8 text-center text-sm text-brand-secondary shadow-sm">
            Você ainda não deu match em nenhum pet. Vá até a aba{" "}
            <strong className="text-brand-text">Explorar</strong> para conhecer
            os pets disponíveis.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sent.map((item) => {
              const badge = getStatusBadge(item.status);
              return (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-brand-card border border-brand-primary-light bg-brand-surface shadow-sm"
                >
                  <div className="relative flex h-40 items-center justify-center bg-brand-blue-light">
                    {item.pet.photoUrl ? (
                      <Image
                        src={item.pet.photoUrl}
                        alt={`Foto de ${item.pet.name}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 320px"
                        className="object-cover"
                      />
                    ) : (
                      <AdoPetSticker
                        kind={getAnimalSticker(item.pet.species)}
                        className="h-12 w-12 text-brand-primary"
                      />
                    )}
                  </div>

                  <div className="space-y-3 p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-extrabold">
                          {item.pet.name}
                        </h3>
                        <p className="text-xs text-brand-secondary">
                          Responsável: @{item.pet.owner.username}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${badge.classes}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    {item.status === "PENDING" && (
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleCancelSent(item.id)}
                        className="w-full rounded-brand-button border border-brand-primary-light py-2 text-xs font-bold text-brand-secondary transition hover:bg-brand-pink-light hover:text-brand-primary-hover disabled:opacity-50"
                      >
                        Cancelar interesse
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
