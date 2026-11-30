"use client"; // Marca o arquivo como componente de cliente para lidar com cliques e estado de carregamento

type BotaoCurtirProps = {
  // Define o formato das propriedades aceitas pelo BotaoCurtir
  aoClicar: () => void; // Função obrigatória executada ao clicar em curtir / dar match
  desabilitado?: boolean; // Opcional: bloqueia o botão manualmente quando true
  carregando?: boolean; // Opcional: indica se o envio ao servidor ainda está em andamento
  texto?: string; // Opcional: texto normal do botão; padrão é "Curtir"
  textoCarregando?: string; // Opcional: texto exibido enquanto carregando for true
}; // Fecha a definição de tipos das props

export function BotaoCurtir({
  // Exporta o componente BotaoCurtir
  aoClicar, // Recebe a função de clique do componente pai
  desabilitado = false, // Padrão: não desabilitado (false)
  carregando = false, // Padrão: não está carregando (false)
  texto = "Curtir", // Texto padrão quando não está carregando
  textoCarregando = "Curtindo...", // Texto padrão enquanto salva/envia o interesse
}: BotaoCurtirProps) {
  // Aplica a tipagem BotaoCurtirProps aos parâmetros
  return (
    // Retorna o JSX do botão
    <button // Elemento HTML de botão
      type="button" // Define como botão comum (não submit)
      onClick={aoClicar} // Executa a função aoClicar quando clicado
      disabled={desabilitado || carregando} // Bloqueia se estiver desabilitado OU se estiver carregando
      className="rounded-brand-button border border-[#EAB6C7] bg-[#B96F89] px-4 py-3 font-bold text-white transition hover:bg-[#A45D77] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer" // Aplica borda baby pink (#EAB6C7), fundo dusty rose (#B96F89), texto branco e efeito hover
    >
      {" "}
      {/* Fecha a tag de abertura do botão */}
      {carregando ? textoCarregando : texto}{" "}
      {/* Ternário: se carregando for true mostra textoCarregando, senão mostra texto */}
    </button> // Fecha a tag button
  ); // Fecha o return
} // Fecha a função do componente BotaoCurtir
