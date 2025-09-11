export type Esporte = 'futebol' | 'basquete' | 'tenis' | 'volei' | 'futsal';

export type TipoAposta = 
  | 'resultado_final' 
  | 'over_under' 
  | 'handicap' 
  | 'ambas_marcam' 
  | 'primeiro_tempo'
  | 'dupla_chance';

export type StatusJogo = 'agendado' | 'ao_vivo' | 'finalizado' | 'cancelado';

export type StatusPalpite = 'pendente' | 'green' | 'red' | 'cancelado';

export interface Time {
  id: string;
  nome: string;
  sigla: string;
  logo: string;
  pais: string;
}

export interface Jogo {
  id: string;
  timeA: Time;
  timeB: Time;
  esporte: Esporte;
  dataHora: string;
  status: StatusJogo;
  placarA?: number;
  placarB?: number;
  odds?: {
    casa: number;
    empate?: number;
    fora: number;
    over25?: number;
    under25?: number;
  };
  competicao: string;
  rodada?: string;
  estadio?: string;
}

export interface Palpite {
  id: string;
  jogoId: string;
  jogo: Jogo;
  tipoAposta: TipoAposta;
  predicao: string;
  descricao: string;
  analise: string;
  confianca: 1 | 2 | 3 | 4 | 5; // estrelas
  odd: number;
  stake: number; // 1-10
  status: StatusPalpite;
  tipster: string;
  dataCriacao: string;
  resultado?: string;
  lucroPerda?: number;
}

export interface Tipster {
  id: string;
  nome: string;
  avatar: string;
  totalPalpites: number;
  acertos: number;
  erros: number;
  taxa_acerto: number;
  lucro_total: number;
  roi: number; // Return on Investment
  sequencia_atual: number;
  melhor_sequencia: number;
  especialidades: Esporte[];
}

export interface EstatisticasDashboard {
  totalPalpites: number;
  acertos: number;
  erros: number;
  pendentes: number;
  taxaAcerto: number;
  lucroTotal: number;
  roi: number;
  sequenciaAtual: number;
  melhorSequencia: number;
  palpitesHoje: number;
  jogosHoje: number;
}

export interface FiltrosPalpites {
  esporte?: Esporte;
  status?: StatusPalpite;
  tipoAposta?: TipoAposta;
  dataInicio?: string;
  dataFim?: string;
  tipster?: string;
  confianca?: number;
}

export interface FiltrosJogos {
  esporte?: Esporte;
  status?: StatusJogo;
  data?: string;
  competicao?: string;
  time?: string;
}