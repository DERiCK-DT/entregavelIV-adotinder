import Link from "next/link";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { getSession } from "@/app/auth";
import { getPetById } from "../../pet-crud";
import EditPetForm from "./edit-pet-form";

interface EditarPetPageProps {
  params: Promise<{ id: string }>;
}

export const instant = false;

export default async function EditarPetPage({ params }: EditarPetPageProps) {
  const session = await getSession();
  const user = session?.user as
    | { userId: number; username: string }
    | undefined;

  if (!user?.userId) {
    redirect("/login");
  }

  const resolvedParams = await params;
  const petId = Number(resolvedParams.id);

  if (Number.isNaN(petId)) {
    redirect("/meus-pets");
  }

  const pet = await getPetById(petId);

  if (!pet) {
    redirect("/meus-pets");
  }

  return (
    <div className="min-h-screen bg-brand-background text-brand-text">
      <Navbar username={user.username} />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        <div>
          <Link
            href="/meus-pets"
            className="text-sm font-semibold text-brand-secondary transition hover:text-brand-primary"
          >
            ← Voltar para Meus Pets
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-brand-text">
            Editar Pet
          </h1>
          <p className="mt-1 text-sm text-brand-secondary">
            Atualize as informações de{" "}
            <strong className="text-brand-text">{pet.name}</strong> ou remova o
            cadastro.
          </p>
        </div>

        <EditPetForm
          id={pet.id}
          initialName={pet.name}
          initialSpecies={pet.species}
          initialAgeMonths={pet.ageMonths}
          initialGender={pet.gender ?? "NOT_INFORMED"}
          initialDescription={pet.description}
          initialAvailable={pet.available}
          initialPhotoUrl={pet.photoUrl ?? null}
        />
      </main>
    </div>
  );
}
