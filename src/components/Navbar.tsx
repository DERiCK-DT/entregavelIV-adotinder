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
    <header className="bg-stone-900 border-b border-stone-800">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/pets" className="font-bold text-lg text-rose-400">
          🐾 Adotinder
        </Link>

        <nav className="flex items-center gap-5 text-sm">
          <Link
            href="/pets"
            className="text-stone-300 hover:text-rose-400 transition"
          >
            Explorar
          </Link>
          <Link
            href="/meus-pets"
            className="text-stone-300 hover:text-rose-400 transition"
          >
            Meus Pets
          </Link>
          <Link
            href="/interesses"
            className="text-stone-300 hover:text-rose-400 transition"
          >
            Interesses
          </Link>
        </nav>

        <div className="flex items-center gap-3 text-sm">
          <span className="text-stone-400">@{username}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="px-3 py-1 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-200 transition cursor-pointer"
          >
            Sair
          </button>
        </div>
      </div>
    </header>
  );
}
