import { redirect } from "next/navigation";
import { getSession } from "@/app/auth";
import { AuthChecker } from "@/app/auth-checker";
import { Navbar } from "@/components/Navbar";
import { prisma } from "@/lib/prisma";
import { InteressesBrowser } from "@/components/InteressesBrowser";

export const instant = false;

export default async function InteressesPage() {
  const session = await getSession();
  const user = session?.user as
    | { userId: number; username: string }
    | undefined;

  if (!user?.userId) {
    redirect("/login");
  }

  // Pedidos recebidos nos pets que pertencem ao usuário logado
  const receivedInterests = await prisma.adoptionInterest.findMany({
    where: {
      pet: {
        ownerId: user.userId,
      },
    },
    include: {
      user: {
        select: {
          id: true,
          username: true,
        },
      },
      pet: {
        select: {
          id: true,
          name: true,
          species: true,
          ageMonths: true,
          gender: true,
          photoUrl: true,
        },
      },
    },
    orderBy: {
      id: "desc",
    },
  });

  // Interesses enviados pelo usuário logado em pets de outras pessoas
  const sentInterests = await prisma.adoptionInterest.findMany({
    where: {
      userId: user.userId,
    },
    include: {
      pet: {
        select: {
          id: true,
          name: true,
          species: true,
          ageMonths: true,
          gender: true,
          photoUrl: true,
          owner: {
            select: {
              username: true,
            },
          },
        },
      },
    },
    orderBy: {
      id: "desc",
    },
  });

  return (
    <AuthChecker>
      <div className="min-h-screen">
        <Navbar username={user.username} />

        <main className="mx-auto max-w-5xl px-4 py-10">
          <InteressesBrowser
            receivedInterests={receivedInterests}
            sentInterests={sentInterests}
          />
        </main>
      </div>
    </AuthChecker>
  );
}
