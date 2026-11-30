"use server";

import { getSession } from "@/app/auth";
import { prisma } from "@/lib/prisma";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

type CreatePetState = {
  success: boolean;
  message: string;
};

export async function createPet(
  _previousState: CreatePetState,
  formData: FormData,
): Promise<CreatePetState> {
  const session = await getSession();
  const user = session?.user as { userId?: number } | undefined;

  if (!user?.userId) redirect("/login");

  const account = await prisma.user.findUnique({
    where: { id: user.userId },
    select: { id: true },
  });

  if (!account) redirect("/login");

  const name = String(formData.get("name") ?? "").trim();
  const species = String(formData.get("species") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const gender = String(formData.get("gender") ?? "");
  const ageValue = Number(formData.get("ageValue"));
  const ageUnit = String(formData.get("ageUnit") ?? "months");
  const photo = formData.get("photo");

  if (name.length < 2 || name.length > 60) {
    return {
      success: false,
      message: "O nome deve ter entre 2 e 60 caracteres.",
    };
  }

  if (!species || species.length > 40) {
    return { success: false, message: "Informe a espécie do pet." };
  }

  if (description.length < 5 || description.length > 1000) {
    return {
      success: false,
      message: "A descrição deve ter entre 5 e 1000 caracteres.",
    };
  }

  if (!Number.isInteger(ageValue) || ageValue < 0 || ageValue > 600) {
    return { success: false, message: "Informe uma idade válida." };
  }

  if (ageUnit !== "months" && ageUnit !== "years") {
    return { success: false, message: "Selecione meses ou anos para a idade." };
  }

  if (!["MALE", "FEMALE", "NOT_INFORMED"].includes(gender)) {
    return { success: false, message: "Selecione o sexo do pet." };
  }

  if (!(photo instanceof File) || photo.size === 0) {
    return { success: false, message: "Escolha uma foto para o pet." };
  }

  const extensions: Record<string, string> = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
  };
  const extension = extensions[photo.type];

  if (!extension) {
    return { success: false, message: "Use uma imagem JPG, PNG ou WebP." };
  }

  if (photo.size > 900 * 1024) {
    return { success: false, message: "A foto deve ter no máximo 900 KB." };
  }

  const ageMonths = ageValue * (ageUnit === "years" ? 12 : 1);
  const uploadDirectory = path.join(process.cwd(), "public", "uploads", "pets");
  const fileName = `${randomUUID()}${extension}`;
  const diskPath = path.join(uploadDirectory, fileName);
  const photoUrl = `/uploads/pets/${fileName}`;

  try {
    await mkdir(uploadDirectory, { recursive: true });
    await writeFile(diskPath, Buffer.from(await photo.arrayBuffer()));
  } catch (error) {
    console.error("Falha ao salvar a foto do pet:", error);
    await unlink(diskPath).catch(() => undefined);
    return {
      success: false,
      message: "Não foi possível salvar a foto. Tente escolher outra imagem.",
    };
  }

  try {
    await prisma.pet.create({
      data: {
        name,
        species,
        ageMonths,
        description,
        gender,
        photoUrl,
        ownerId: user.userId,
      },
    });
  } catch (error) {
    console.error("Falha ao cadastrar pet no banco:", error);
    await unlink(diskPath).catch(() => undefined);
    return {
      success: false,
      message:
        "A foto foi recebida, mas não foi possível salvar os dados do pet. Confira o terminal do servidor.",
    };
  }

  revalidatePath("/meus-pets");
  revalidatePath("/interesses");
  return { success: true, message: `${name} foi cadastrado para adoção!` };
}
