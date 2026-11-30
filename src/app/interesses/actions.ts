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
    return {
      success: false,
      message: "Você já demonstrou interesse neste pet.",
    };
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

export async function respondToInterest(
  interestId: number,
  status: "ACCEPTED" | "REJECTED",
) {
  const session = await getSession();
  const user = session?.user as { userId?: number } | undefined;

  if (!user?.userId) redirect("/login");
  if (!Number.isInteger(interestId) || interestId < 1) {
    return { success: false, message: "Pedido inválido." };
  }

  const interest = await prisma.adoptionInterest.findUnique({
    where: { id: interestId },
    include: { pet: true },
  });

  if (!interest || interest.pet.ownerId !== user.userId) {
    return { success: false, message: "Pedido não encontrado." };
  }

  try {
    await prisma.adoptionInterest.update({
      where: { id: interestId },
      data: { status },
    });

    if (status === "ACCEPTED") {
      await prisma.pet.update({
        where: { id: interest.petId },
        data: { available: false },
      });
    }
  } catch {
    return {
      success: false,
      message: "Não foi possível atualizar o pedido. Tente novamente.",
    };
  }

  revalidatePath("/interesses");
  revalidatePath("/pets");
  revalidatePath("/meus-pets");

  return { success: true };
}

export async function cancelInterest(interestId: number) {
  const session = await getSession();
  const user = session?.user as { userId?: number } | undefined;

  if (!user?.userId) redirect("/login");
  if (!Number.isInteger(interestId) || interestId < 1) {
    return { success: false, message: "Interesse inválido." };
  }

  const interest = await prisma.adoptionInterest.findUnique({
    where: { id: interestId },
    select: { id: true, userId: true },
  });

  if (!interest || interest.userId !== user.userId) {
    return { success: false, message: "Interesse não encontrado." };
  }

  try {
    await prisma.adoptionInterest.delete({
      where: { id: interestId },
    });
  } catch {
    return {
      success: false,
      message: "Não foi possível cancelar o interesse. Tente novamente.",
    };
  }

  revalidatePath("/interesses");
  revalidatePath("/pets");
  revalidatePath("/meus-pets");

  return { success: true };
}
