// Feed principal estilo Tinder

import { AuthChecker } from "../auth-checker";
import { getSession } from "../auth";
import { Navbar } from "@/components/Navbar";

export const instant = false;

export default async function PetsPage() {
  const session = await getSession();
  const user = session?.user as
    | { userId: number; username: string }
    | undefined;

  return (
    <AuthChecker>
      <div className="min-h-screen bg-brand-background text-brand-text">
        <Navbar username={user?.username ?? "usuário"} />

        <main className="max-w-md mx-auto px-4 py-10">
          <h1 className="text-xl font-bold mb-2">Descobrir Pets</h1>
          <p className="text-sm text-brand-secondary mb-6">
            Curta os pets disponíveis para demonstrar interesse na adoção.
          </p>

          {/* TODO (Colega 1): Buscar pets disponíveis no Prisma (where: { available: true, ownerId: { not: user.userId } }) */}
          {/* TODO (Colega 1): Renderizar o card estilo Tinder com botões "Passar" e "Quero Adotar" (cria AdoptionInterest) */}
          <div className="bg-brand-surface border border-brand-primary-light rounded-brand-card p-8 text-center space-y-3 shadow-sm">
            <div className="text-4xl">🐶</div>
            <h2 className="font-semibold text-brand-text">
              Área do Card de Adoção
            </h2>
            <p className="text-sm text-brand-secondary">
              Estrutura pronta. Falta conectar a listagem de pets e os botões de
              curtir/passar.
            </p>
          </div>
        </main>
      </div>
    </AuthChecker>
  );
}
