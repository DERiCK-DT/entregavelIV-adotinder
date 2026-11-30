// Feed principal estilo Tinder

import { AuthChecker } from "../auth-checker";
import { getSession } from "../auth";
import { Navbar } from "@/components/Navbar";
import { MatchPetBrowser } from "@/components/MatchPetBrowser";
import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function PetsPage() {
  const session = await getSession();
  const user = session?.user as
    | { userId: number; username: string }
    | undefined;

  const pets =
    user?.userId !== undefined
      ? await prisma.pet.findMany({
          where: {
            available: true,
            ownerId: { not: user.userId },
            interests: { none: { userId: user.userId } },
          },
          select: {
            id: true,
            name: true,
            species: true,
            ageMonths: true,
            description: true,
            gender: true,
            photoUrl: true,
          },
          orderBy: { createdAt: "desc" },
        })
      : [];

  return (
    <AuthChecker>
      <div className="min-h-screen bg-brand-background text-brand-text">
        <Navbar username={user?.username ?? "usuário"} />

        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          <MatchPetBrowser pets={pets} />
        </main>
      </div>
    </AuthChecker>
  );
}
