"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/app/auth";

type SessionUser = {
  userId: number;
  username: string;
};

async function getLoggedUser(): Promise<SessionUser | null> {
  const session = await getSession();
  if (!session || typeof session !== "object" || !("user" in session)) {
    return null;
  }
  return session.user as SessionUser;
}

export async function getMyPets() {
  const user = await getLoggedUser();
  if (!user) return [];

  return prisma.pet.findMany({
    where: { ownerId: user.userId },
    include: {
      interests: {
        where: { status: "PENDING" },
        select: { id: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getPetById(id: number) {
  const user = await getLoggedUser();
  if (!user) return null;

  return prisma.pet.findFirst({
    where: { id, ownerId: user.userId },
  });
}

export async function createPet(
  name: string,
  species: string,
  ageMonths: number,
  description: string
) {
  const user = await getLoggedUser();
  if (!user) {
    return { sucesso: false, erro: "Você precisa estar logado para cadastrar um pet." };
  }

  if (!name.trim() || !species.trim() || !description.trim()) {
    return { sucesso: false, erro: "Preencha todos os campos obrigatórios." };
  }

  if (Number.isNaN(ageMonths) || ageMonths < 0) {
    return { sucesso: false, erro: "Informe uma idade válida em meses." };
  }

  await prisma.pet.create({
    data: {
      name: name.trim(),
      species: species.trim(),
      ageMonths: Math.floor(ageMonths),
      description: description.trim(),
      available: true,
      ownerId: user.userId,
    },
  });

  revalidatePath("/meus-pets");
  revalidatePath("/pets");
  return { sucesso: true };
}

export async function editPet(
  id: number,
  name: string,
  species: string,
  ageMonths: number,
  description: string,
  available: boolean
) {
  const user = await getLoggedUser();
  if (!user) {
    return { sucesso: false, erro: "Você precisa estar logado para editar um pet." };
  }

  if (!name.trim() || !species.trim() || !description.trim()) {
    return { sucesso: false, erro: "Preencha todos os campos obrigatórios." };
  }

  if (Number.isNaN(ageMonths) || ageMonths < 0) {
    return { sucesso: false, erro: "Informe uma idade válida em meses." };
  }

  const petExistente = await prisma.pet.findFirst({
    where: { id, ownerId: user.userId },
  });

  if (!petExistente) {
    return { sucesso: false, erro: "Pet não encontrado ou sem permissão de edição." };
  }

  await prisma.pet.update({
    where: { id },
    data: {
      name: name.trim(),
      species: species.trim(),
      ageMonths: Math.floor(ageMonths),
      description: description.trim(),
      available,
    },
  });

  revalidatePath("/meus-pets");
  revalidatePath("/pets");
  return { sucesso: true };
}

export async function deletePet(id: number) {
  const user = await getLoggedUser();
  if (!user) {
    return { sucesso: false, erro: "Você precisa estar logado para excluir um pet." };
  }

  const petExistente = await prisma.pet.findFirst({
    where: { id, ownerId: user.userId },
  });

  if (!petExistente) {
    return { sucesso: false, erro: "Pet não encontrado ou sem permissão para excluir." };
  }

  await prisma.pet.delete({
    where: { id },
  });

  revalidatePath("/meus-pets");
  revalidatePath("/pets");
  return { sucesso: true };
}
