"use client"; // Marca o arquivo como componente de cliente (permite clique e interatividade no navegador)

type BotaoPassarProps = {
  // Define o formato das propriedades que o botão pode receber
  aoClicar: () => void; // Função obrigatória executada quando o usuário clica em "Passar"
  desabilitado?: boolean; // Opcional: bloqueia o clique quando verdadeiro (ex.: durante requisição)
  texto?: string; // Opcional: permite mudar o texto do botão; padrão é "Passar"
}; // Fecha a definição de tipos das props

export function BotaoPassar({
  // Exporta o componente para ser importado em outras telas
  aoClicar, // Recebe a função de clique passada pelo componente pai
  desabilitado = false, // Se não for informado, começa habilitado (false)
  texto = "Passar", // Se não for informado, exibe "Passar"
}: BotaoPassarProps) {
  // Aplica a tipagem BotaoPassarProps aos parâmetros
  return (
    // Retorna o JSX (HTML com classes) que será renderizado na tela
    <button // Elemento HTML nativo de botão
      type="button" // Evita que o botão envie um formulário sem querer
      onClick={aoClicar} // Chama a função aoClicar toda vez que houver clique
      disabled={desabilitado} // Desativa o botão no navegador quando desabilitado for true
      className="rounded-brand-button border border-[#A9CDE2] bg-[#DCEBF4] px-4 py-3 font-bold text-[#55414A] transition hover:bg-[#A9CDE2] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer" // Aplica borda, azul suave (#DCEBF4), texto marrom ameixa (#55414A), hover em powder blue (#A9CDE2) e estilo de desabilitado
    >
      {" "}
      {/* Fecha a tag de abertura do botão */}
      {texto} {/* Renderiza o texto do botão na tela */}
    </button> // Fecha a tag button
  ); // Fecha o return
} // Fecha a função do componente BotaoPassar
