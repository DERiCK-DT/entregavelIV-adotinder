"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/app/auth";

type SessionUser = {
  userId: number;
  username: string;
};

export type ActionState = {
  success: boolean;
  message: string;
};

const MAX_PHOTO_SIZE = 900 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

async function getLoggedUser(): Promise<SessionUser | null> {
  const session = await getSession();
  if (!session || typeof session !== "object" || !("user" in session)) {
    return null;
  }
  return session.user as SessionUser;
}

async function processPhotoFile(
  file: File | null,
): Promise<{ url?: string; error?: string }> {
  if (!file || file.size === 0) {
    return {};
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return { error: "Formato inválido. Envie uma imagem JPG, PNG ou WebP." };
  }

  if (file.size > MAX_PHOTO_SIZE) {
    return { error: "A foto deve ter no máximo 900 KB." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = buffer.toString("base64");
  return { url: `data:${file.type};base64,${base64}` };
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

export async function editPet(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await getLoggedUser();
  if (!user) {
    return {
      success: false,
      message: "Você precisa estar logado para editar um pet.",
    };
  }

  const id = Number(formData.get("id"));
  const name = String(formData.get("name") ?? "").trim();
  const species = String(formData.get("species") ?? "").trim();
  const ageValue = Number(formData.get("ageValue"));
  const ageUnit = String(formData.get("ageUnit") ?? "months");
  const gender = String(formData.get("gender") ?? "NOT_INFORMED");
  const description = String(formData.get("description") ?? "").trim();
  const available = formData.get("available") === "on";
  const photoFile = formData.get("photo") as File | null;

  if (Number.isNaN(id)) {
    return { success: false, message: "Pet inválido." };
  }

  if (name.length < 2 || name.length > 60) {
    return {
      success: false,
      message: "O nome deve ter entre 2 e 60 caracteres.",
    };
  }

  if (!species) {
    return { success: false, message: "Selecione a espécie do pet." };
  }

  if (Number.isNaN(ageValue) || ageValue < 0 || ageValue > 600) {
    return { success: false, message: "Informe uma idade válida." };
  }

  if (description.length < 5 || description.length > 1000) {
    return {
      success: false,
      message: "A descrição deve ter entre 5 e 1000 caracteres.",
    };
  }

  const allowedGenders = ["NOT_INFORMED", "MALE", "FEMALE"];
  const safeGender = allowedGenders.includes(gender) ? gender : "NOT_INFORMED";

  const ageMonths =
    ageUnit === "years" ? Math.floor(ageValue) * 12 : Math.floor(ageValue);

  const petExistente = await prisma.pet.findFirst({
    where: { id, ownerId: user.userId },
  });

  if (!petExistente) {
    return {
      success: false,
      message: "Pet não encontrado ou sem permissão de edição.",
    };
  }

  const photoResult = await processPhotoFile(photoFile);
  if (photoResult.error) {
    return { success: false, message: photoResult.error };
  }

  await prisma.pet.update({
    where: { id },
    data: {
      name,
      species,
      ageMonths,
      gender: safeGender as "NOT_INFORMED" | "MALE" | "FEMALE",
      description,
      available,
      ...(photoResult.url ? { photoUrl: photoResult.url } : {}),
    },
  });

  revalidatePath("/meus-pets");
  revalidatePath("/pets");
  redirect("/meus-pets");
}

export async function deletePet(id: number): Promise<ActionState> {
  const user = await getLoggedUser();
  if (!user) {
    return {
      success: false,
      message: "Você precisa estar logado para excluir um pet.",
    };
  }

  const petExistente = await prisma.pet.findFirst({
    where: { id, ownerId: user.userId },
  });

  if (!petExistente) {
    return {
      success: false,
      message: "Pet não encontrado ou sem permissão para excluir.",
    };
  }

  await prisma.pet.delete({
    where: { id },
  });

  revalidatePath("/meus-pets");
  revalidatePath("/pets");
  return { success: true, message: "Pet excluído com sucesso." };
}
