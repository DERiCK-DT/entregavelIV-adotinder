import Link from "next/link";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { getSession } from "@/app/auth";
import { getPetById } from "../../pet-crud";
import EditPetForm from "./edit-pet-form";

interface EditarPetPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditarPetPage({ params }: EditarPetPageProps) {
  const session = await getSession();
  const user = session?.user as { userId: number; username: string } | undefined;

  if (!user) {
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
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <Navbar username={user.username} />

      <main className="max-w-xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Link
            href="/meus-pets"
            className="text-sm text-stone-400 hover:text-rose-400 transition"
          >
            ← Voltar para Meus Pets
          </Link>
          <h1 className="text-2xl font-bold text-stone-100 mt-2">
            Editar Pet
          </h1>
          <p className="text-sm text-stone-400">
            Atualize as informações de <strong className="text-stone-200">{pet.name}</strong> ou remova-o
            da lista.
          </p>
        </div>

        <EditPetForm
          id={pet.id}
          initialName={pet.name}
          initialSpecies={pet.species}
          initialAgeMonths={pet.ageMonths}
          initialDescription={pet.description}
          initialAvailable={pet.available}
        />
      </main>
    </div>
  );
}