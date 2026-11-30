import { getSession } from "@/app/auth";
import { Navbar } from "@/components/Navbar";
import { MatchPetBrowser } from "@/components/MatchPetBrowser";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export const instant = false;

export default async function InteressesPage() {
  const session = await getSession();
  const user = session?.user as
    | { userId: number; username: string }
    | undefined;

  if (!user?.userId) redirect("/login");

  const pets = await prisma.pet.findMany({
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
  });

  return (
    <div className="min-h-screen bg-brand-background text-brand-text">
      <Navbar username={user.username} />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <MatchPetBrowser pets={pets} />
      </main>
    </div>
  );
}
