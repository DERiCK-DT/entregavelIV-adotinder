"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteSession } from "@/app/auth";

type NavbarProps = {
  username: string;
};

export function Navbar({ username }: NavbarProps) {
  const router = useRouter();

  async function handleLogout() {
    await deleteSession();
    router.push("/login");
  }

  return (
    <header className="bg-brand-surface border-b border-brand-primary-light shadow-sm">
      <div className="max-w-6xl mx-auto px-4 min-h-16 flex items-center justify-between gap-5">
        <Link href="/pets" className="font-extrabold text-xl text-brand-primary">
          🐾 AdoPet
        </Link>

        <nav className="flex items-center gap-5 text-sm">
          <Link
            href="/pets"
            className="text-brand-secondary hover:text-brand-primary-hover transition"
          >
            Explorar
          </Link>
          <Link
            href="/meus-pets"
            className="text-brand-secondary hover:text-brand-primary-hover transition"
          >
            Meus Pets
          </Link>
          <Link
            href="/interesses"
            className="text-brand-secondary hover:text-brand-primary-hover transition"
          >
            Interesses
          </Link>
        </nav>

        <div className="flex items-center gap-3 text-sm">
          <span className="text-brand-secondary">@{username}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="px-3 py-2 rounded-brand-button bg-brand-primary-light hover:bg-brand-pink-soft text-brand-text transition cursor-pointer"
          >
            Sair
          </button>
        </div>
      </div>
    </header>
  );
}
