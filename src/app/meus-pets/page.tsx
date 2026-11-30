import Link from "next/link";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { getSession } from "@/app/auth";
import { getMyPets } from "./pet-crud";

export default async function MeusPetsPage() {
  const session = await getSession();
  const user = session?.user as { userId: number; username: string } | undefined;

  if (!user) {
    redirect("/login");
  }

  const pets = await getMyPets();

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <Navbar username={user.username} />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-stone-100">Meus Pets</h1>
            <p className="text-sm text-stone-400">
              Gerencie os animais que você cadastrou para adoção.
            </p>
          </div>

          <Link
            href="/meus-pets/novo"
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-rose-500 text-white font-medium hover:bg-rose-600 transition"
          >
            + Novo Pet
          </Link>
        </div>

        {pets.length === 0 ? (
          <div className="bg-stone-900 rounded-xl border border-stone-800 p-10 text-center">
            <p className="text-stone-400 mb-4">
              Você ainda não cadastrou nenhum pet para adoção.
            </p>
            <Link
              href="/meus-pets/novo"
              className="inline-block px-4 py-2 rounded-lg bg-rose-500 text-white font-medium hover:bg-rose-600 transition"
            >
              Cadastrar primeiro pet
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pets.map((pet) => (
              <div
                key={pet.id}
                className="bg-stone-900 rounded-xl border border-stone-800 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h2 className="text-lg font-semibold text-stone-100">
                      {pet.name}
                    </h2>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        pet.available
                          ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                          : "bg-stone-800 text-stone-400 border border-stone-700"
                      }`}
                    >
                      {pet.available ? "Disponível" : "Adotado"}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-rose-400 mb-2">
                    {pet.species} • {pet.ageMonths}{" "}
                    {pet.ageMonths === 1 ? "mês" : "meses"}
                  </p>

                  <p className="text-sm text-stone-300 line-clamp-3">
                    {pet.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-800 flex justify-end">
                  <Link
                    href={`/meus-pets/editar/${pet.id}`}
                    className="text-sm font-medium text-rose-400 hover:text-rose-300 transition"
                  >
                    Editar / Excluir →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}