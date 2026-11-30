import Image from "next/image";
import { redirect } from "next/navigation";
import { getSession } from "@/app/auth";
import { Navbar } from "@/components/Navbar";
import { PetRegistrationForm } from "@/components/PetRegistrationForm";
import { prisma } from "@/lib/prisma";

export const instant = false;

function formatAge(ageMonths: number) {
  if (ageMonths < 1) return "Menos de 1 mês";
  if (ageMonths < 12) return `${ageMonths} ${ageMonths === 1 ? "mês" : "meses"}`;

  const years = Math.floor(ageMonths / 12);
  const months = ageMonths % 12;
  const yearLabel = years === 1 ? "ano" : "anos";

  return months > 0
    ? `${years} ${yearLabel} e ${months} ${months === 1 ? "mês" : "meses"}`
    : `${years} ${yearLabel}`;
}

export default async function MeusPetsPage() {
  const session = await getSession();
  const user = session?.user as
    | { userId: number; username: string }
    | undefined;

  if (!user?.userId) redirect("/login");

  const account = await prisma.user.findUnique({
    where: { id: user.userId },
    select: { username: true },
  });

  if (!account) redirect("/login");

  const pets = await prisma.pet.findMany({
    where: { ownerId: user.userId },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-brand-background text-brand-text">
      <Navbar username={account.username} />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        <header>
          <h1 className="text-2xl font-bold">Meus Pets para Adoção</h1>
          <p className="mt-1 text-sm text-brand-secondary">
            Cadastre e acompanhe os animais que você colocou para adoção.
          </p>
        </header>

        <PetRegistrationForm />

        {pets.length === 0 ? (
          <div className="rounded-brand-card border border-brand-primary-light bg-brand-surface p-8 text-center text-brand-secondary shadow-sm">
            Você ainda não cadastrou nenhum pet.
          </div>
        ) : (
          <section aria-label="Pets cadastrados" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pets.map((pet) => (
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
                    <div className="flex h-full items-center justify-center text-6xl" aria-label="Foto não cadastrada">
                      🐾
                    </div>
                  )}
                </div>
                <div className="space-y-2 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold">{pet.name}</h2>
                      <p className="text-sm text-brand-secondary">
                        {pet.species} · {formatAge(pet.ageMonths)}
                      </p>
                    </div>
                    <span className="rounded-full bg-brand-pink-light px-3 py-1 text-xs font-semibold text-brand-primary-hover">
                      {pet.gender === "MALE"
                        ? "Macho"
                        : pet.gender === "FEMALE"
                          ? "Fêmea"
                          : "Sexo não informado"}
                    </span>
                  </div>
                  <p className="line-clamp-3 text-sm leading-6 text-brand-secondary">
                    {pet.description}
                  </p>
                  <p className="text-xs font-semibold text-brand-success">
                    {pet.available ? "Disponível para adoção" : "Indisponível"}
                  </p>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
