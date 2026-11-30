"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createUser, login } from "../auth";

export default function LoginPage() {
  const router = useRouter();
  const [modoCadastro, setModoCadastro] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [sucesso, setSucesso] = useState(false);
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMensagem("");
    setCarregando(true);

    if (modoCadastro) {
      const resposta = await createUser(username.trim(), password);
      setSucesso(resposta.success);
      setMensagem(resposta.message);
      setCarregando(false);

      if (resposta.success) {
        setModoCadastro(false);
        setPassword("");
      }
      return;
    }

    const resposta = await login(username.trim(), password);
    setSucesso(resposta.success);
    setMensagem(resposta.message);
    setCarregando(false);

    if (resposta.success) {
      router.push("/pets");
    }
  }

  return (
    <div className="min-h-screen bg-brand-background text-brand-text flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-brand-surface p-7 rounded-brand-card border border-brand-primary-light shadow-lg">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center h-16 w-16 mb-3">
            <span className="relative inline-block h-14 w-14 overflow-hidden">
              <Image
                src="/simbAdoPet.png"
                alt=""
                width={140}
                height={93}
                unoptimized
                className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
              />
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-brand-primary">AdoPet</h1>
          <p className="text-sm text-brand-secondary mt-1">
            {modoCadastro
              ? "Crie sua conta para encontrar um novo amigo"
              : "Entre para conhecer pets esperando um lar"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-brand-text mb-1">
              Usuário
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="4 a 10 caracteres"
              required
              className="w-full px-3 py-2 bg-brand-background border border-brand-pink-soft rounded-brand-input text-brand-text placeholder-brand-secondary focus:outline-none focus:border-brand-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-text mb-1">
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              required
              className="w-full px-3 py-2 bg-brand-background border border-brand-pink-soft rounded-brand-input text-brand-text placeholder-brand-secondary focus:outline-none focus:border-brand-primary"
            />
          </div>

          {mensagem && (
            <p
              className={`text-sm p-2.5 rounded-lg border ${
                sucesso
                  ? "bg-brand-success/10 border-brand-success/30 text-brand-success"
                  : "bg-brand-error/10 border-brand-error/30 text-brand-error"
              }`}
            >
              {mensagem}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="w-full bg-brand-primary hover:bg-brand-primary-hover text-white font-semibold py-2.5 rounded-brand-button transition cursor-pointer disabled:opacity-50"
          >
            {carregando
              ? "Carregando..."
              : modoCadastro
                ? "Criar conta"
                : "Entrar"}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-brand-primary-light text-center">
          <button
            type="button"
            onClick={() => {
              setModoCadastro(!modoCadastro);
              setMensagem("");
            }}
            className="text-sm text-brand-secondary hover:text-brand-primary-hover transition cursor-pointer"
          >
            {modoCadastro
              ? "Já tem uma conta? Faça login"
              : "Ainda não tem conta? Cadastre-se"}
          </button>
        </div>
      </div>
    </div>
  );
}
