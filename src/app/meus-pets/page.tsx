import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/app/auth";
import { Navbar } from "@/components/Navbar";
import { PetRegistrationForm } from "@/components/PetRegistrationForm";
import { AdoPetSticker } from "@/components/AdoPetSticker";
import { getMyPets } from "./pet-crud";

export const instant = false;

export default async function MeusPetsPage() {
  const session = await getSession();
  const user = session?.user as
    | { userId: number; username: string }
    | undefined;

  if (!user?.userId) redirect("/login");

  const pets = await getMyPets();

  return (
    <div className="min-h-screen bg-brand-background text-brand-text">
      <Navbar username={user.username} />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        <header>
          <h1 className="text-2xl font-bold">Meus Pets</h1>
          <p className="mt-1 text-sm text-brand-secondary">
            Gerencie os animais que você cadastrou para adoção.
          </p>
        </header>

        <PetRegistrationForm />

        {pets.length === 0 ? (
          <div className="rounded-brand-card border border-brand-primary-light bg-brand-surface p-8 text-center text-brand-secondary shadow-sm">
            Você ainda não cadastrou nenhum pet para adoção.
          </div>
        ) : (
          <section
            aria-label="Pets cadastrados"
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {pets.map((pet) => {
              const hasPendingMatch = pet.interests.length > 0;
              const statusLabel = !pet.available
                ? "Adotado"
                : hasPendingMatch
                  ? "Deu Match!"
                  : "Disponível para adoção";
              const statusColor = !pet.available
                ? "bg-brand-secondary/10 text-brand-secondary"
                : hasPendingMatch
                  ? "bg-brand-error/10 text-brand-error"
                  : "bg-brand-success/10 text-brand-success";

              return (
                <article
                  key={pet.id}
                  className="overflow-hidden rounded-brand-card border border-brand-primary-light bg-brand-surface shadow-sm"
                >
                  <div className="relative aspect-[4/3] bg-brand-pink-light">
                    {pet.photoUrl ? (
                      <Image
                        src={pet.photoUrl}
                        alt={`Foto de ${pet.name}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <div
                        className="flex h-full items-center justify-center text-6xl"
                        aria-label="Foto não cadastrada"
                      >
                        <AdoPetSticker
                          kind="paw"
                          className="h-12 w-12 text-brand-secondary"
                        />
                      </div>
                    )}
                  </div>

                  <div className="space-y-3 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-bold">{pet.name}</h2>
                        <p className="text-sm text-brand-secondary">
                          {pet.species} · {pet.ageMonths}{" "}
                          {pet.ageMonths === 1 ? "mês" : "meses"}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-right text-xs font-semibold ${statusColor}`}
                      >
                        {statusLabel}
                      </span>
                    </div>

                    <p className="text-sm text-brand-secondary">
                      Sexo:{" "}
                      {pet.gender === "MALE"
                        ? "Macho"
                        : pet.gender === "FEMALE"
                          ? "Fêmea"
                          : "Não informado"}
                    </p>
                    <p className="line-clamp-3 text-sm leading-6 text-brand-secondary">
                      {pet.description}
                    </p>

                    <div className="flex justify-end border-t border-brand-primary-light pt-3">
                      <Link
                        href={`/meus-pets/editar/${pet.id}`}
                        className="text-sm font-semibold text-brand-primary hover:text-brand-primary-hover"
                      >
                        Editar / Excluir →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}
