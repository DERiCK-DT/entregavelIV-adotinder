"use server";

import { getSession } from "@/app/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function sendMatch(petId: number) {
  const session = await getSession();
  const user = session?.user as { userId?: number } | undefined;

  if (!user?.userId) redirect("/login");
  if (!Number.isInteger(petId) || petId < 1) {
    return { success: false, message: "Pet inválido." };
  }

  const pet = await prisma.pet.findFirst({
    where: {
      id: petId,
      available: true,
      ownerId: { not: user.userId },
    },
    select: { id: true },
  });

  if (!pet) {
    return { success: false, message: "Este pet não está mais disponível." };
  }

  const previousInterest = await prisma.adoptionInterest.findFirst({
    where: { userId: user.userId, petId },
    select: { id: true },
  });

  if (previousInterest) {
    return { success: false, message: "Você já demonstrou interesse neste pet." };
  }

  try {
    await prisma.adoptionInterest.create({
      data: {
        userId: user.userId,
        petId,
        status: "PENDING",
      },
    });
  } catch {
    return {
      success: false,
      message: "Não foi possível enviar seu interesse. Tente novamente.",
    };
  }

  revalidatePath("/interesses");
  revalidatePath("/pets");
  revalidatePath("/meus-pets");

  return { success: true };
}
