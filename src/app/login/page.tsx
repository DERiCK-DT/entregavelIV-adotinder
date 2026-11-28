"use client";

import { useState } from "react";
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
    <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-stone-900 p-7 rounded-xl border border-stone-800 shadow-lg">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-500/15 text-rose-400 text-xl mb-3">
            🐾
          </div>
          <h1 className="text-2xl font-bold text-rose-400">Adotinder</h1>
          <p className="text-sm text-stone-400 mt-1">
            {modoCadastro
              ? "Crie sua conta para encontrar um novo amigo"
              : "Entre para conhecer pets esperando um lar"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-300 mb-1">
              Usuário
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="4 a 10 caracteres"
              required
              className="w-full px-3 py-2 bg-stone-950 border border-stone-700 rounded-lg text-stone-100 placeholder-stone-500 focus:outline-none focus:border-rose-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-300 mb-1">
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 6 caracteres"
              required
              className="w-full px-3 py-2 bg-stone-950 border border-stone-700 rounded-lg text-stone-100 placeholder-stone-500 focus:outline-none focus:border-rose-400"
            />
          </div>

          {mensagem && (
            <p
              className={`text-sm p-2.5 rounded-lg border ${
                sucesso
                  ? "bg-emerald-950/60 border-emerald-800 text-emerald-300"
                  : "bg-rose-950/60 border-rose-800 text-rose-300"
              }`}
            >
              {mensagem}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="w-full bg-rose-500 hover:bg-rose-600 text-white font-medium py-2.5 rounded-lg transition cursor-pointer disabled:opacity-50"
          >
            {carregando
              ? "Carregando..."
              : modoCadastro
                ? "Criar conta"
                : "Entrar"}
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-stone-800 text-center">
          <button
            type="button"
            onClick={() => {
              setModoCadastro(!modoCadastro);
              setMensagem("");
            }}
            className="text-sm text-stone-400 hover:text-rose-400 transition cursor-pointer"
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
