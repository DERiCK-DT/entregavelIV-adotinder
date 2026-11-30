// CRUD dos pets cadastrados pelo usuário logado

import { AuthChecker } from "../auth-checker";
import { getSession } from "../auth";
import { Navbar } from "@/components/Navbar";

export const instant = false;

export default async function MeusPetsPage() {
  const session = await getSession();
  const user = session?.user as
    | { userId: number; username: string }
    | undefined;

  return (
    <AuthChecker>
      <div className="min-h-screen bg-brand-background text-brand-text">
        <Navbar username={user?.username ?? "usuário"} />

        <main className="max-w-4xl mx-auto px-4 py-10 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold">Meus Pets para Adoção</h1>
              <p className="text-sm text-brand-secondary">
                Cadastre e gerencie os animais que você colocou para adoção.
              </p>
            </div>

            {/* TODO (Colega 2): Abrir formulário/modal para criar novo Pet vinculado ao user.userId */}
            <button
              type="button"
              className="px-4 py-2 rounded-brand-button bg-brand-primary hover:bg-brand-primary-hover text-sm font-semibold text-white transition cursor-pointer"
            >
              + Novo Pet
            </button>
          </div>

          {/* TODO (Colega 2): Listar pets com where: { ownerId: user.userId } e botões de Editar e Excluir */}
          <div className="bg-brand-surface border border-brand-primary-light rounded-brand-card p-8 text-center text-sm text-brand-secondary shadow-sm">
            Nenhum pet cadastrado ainda. Área pronta para o CRUD de criação,
            edição e exclusão.
          </div>
        </main>
      </div>
    </AuthChecker>
  );
}
