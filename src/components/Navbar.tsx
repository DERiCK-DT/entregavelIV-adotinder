"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { deleteSession } from "@/app/auth";

type NavbarProps = {
  username?: string;
};

export function Navbar({ username }: NavbarProps) {
  const router = useRouter();

  async function handleLogout() {
    await deleteSession();
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-brand-primary-light bg-brand-surface/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:min-h-16 sm:flex-nowrap sm:gap-5 sm:py-0">
        <Link
          href="/pets"
          className="group shrink-0 font-extrabold text-xl text-brand-primary"
        >
          <span className="relative inline-block h-8 w-8 overflow-hidden align-middle">
            <Image
              src="/simbAdoPet.png"
              alt=""
              width={80}
              height={53}
              unoptimized
              className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
            />
          </span>{" "}
          AdoPet
        </Link>

        <nav
          aria-label="Navegação principal"
          className="order-3 flex w-full items-center justify-center gap-1 text-sm sm:order-2 sm:w-auto sm:gap-2"
        >
          <Link
            href="/pets"
            className="whitespace-nowrap rounded-full px-3 py-2 text-brand-secondary transition hover:bg-brand-pink-light hover:text-brand-primary-hover"
          >
            Explorar
          </Link>
          <Link
            href="/meus-pets"
            className="whitespace-nowrap rounded-full px-3 py-2 text-brand-secondary transition hover:bg-brand-pink-light hover:text-brand-primary-hover"
          >
            Meus Pets
          </Link>
          <Link
            href="/interesses"
            className="whitespace-nowrap rounded-full px-3 py-2 text-brand-secondary transition hover:bg-brand-pink-light hover:text-brand-primary-hover"
          >
            Interesses
          </Link>
        </nav>

        <div className="order-2 flex shrink-0 items-center gap-2 text-sm sm:order-3 sm:gap-3">
          {username && (
            <span className="hidden text-brand-secondary md:block">
              @{username}
            </span>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-brand-button bg-brand-primary-light px-3 py-2 text-brand-text transition hover:bg-brand-pink-soft"
          >
            Sair
          </button>
        </div>
      </div>
    </header>
  );
}
