import { Jogo, Palpite, Tipster, EstatisticasDashboard, Time } from './types';

// Times mock
export const times: Time[] = [
  {
    id: '1',
    nome: 'Palmeiras',
    sigla: 'PAL',
    logo: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a415bd38-8d38-4e2f-9654-d5e943ca8b41.png',
    pais: 'Brasil'
  },
  {
    id: '2',
    nome: 'Flamengo',
    sigla: 'FLA',
    logo: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6b1bb841-3947-44bf-9402-406415c2faf2.png',
    pais: 'Brasil'
  },
  {
    id: '3',
    nome: 'São Paulo',
    sigla: 'SAO',
    logo: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/68f08823-a99c-4c86-a829-7162927b4ab2.png',
    pais: 'Brasil'
  },
  {
    id: '4',
    nome: 'Corinthians',
    sigla: 'COR',
    logo: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/cf749e46-5979-4cf9-aa5a-e7f8747fbd69.png',
    pais: 'Brasil'
  },
  {
    id: '5',
    nome: 'Real Madrid',
    sigla: 'RMA',
    logo: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/bf0db49a-0736-47b1-8a3a-57f6a3a07369.png',
    pais: 'Espanha'
  },
  {
    id: '6',
    nome: 'Barcelona',
    sigla: 'BAR',
    logo: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/ea31bacf-e7e7-4042-8441-56ea3089df28.png',
    pais: 'Espanha'
  },
  {
    id: '7',
    nome: 'Manchester City',
    sigla: 'MCI',
    logo: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f8266738-753f-43c3-ae0a-f5bcc107d0e7.png',
    pais: 'Inglaterra'
  },
  {
    id: '8',
    nome: 'Liverpool',
    sigla: 'LIV',
    logo: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b730e382-1974-4622-b626-3de1983727b4.png',
    pais: 'Inglaterra'
  }
];

// Jogos mock
export const jogos: Jogo[] = [
  {
    id: '1',
    timeA: times[0], // Palmeiras
    timeB: times[1], // Flamengo
    esporte: 'futebol',
    dataHora: '2024-12-28T20:00:00Z',
    status: 'agendado',
    odds: {
      casa: 2.10,
      empate: 3.40,
      fora: 3.20,
      over25: 1.85,
      under25: 1.95
    },
    competicao: 'Brasileirão Série A',
    rodada: '38ª Rodada',
    estadio: 'Allianz Parque'
  },
  {
    id: '2',
    timeA: times[2], // São Paulo
    timeB: times[3], // Corinthians
    esporte: 'futebol',
    dataHora: '2024-12-28T18:30:00Z',
    status: 'agendado',
    odds: {
      casa: 2.65,
      empate: 3.10,
      fora: 2.80,
      over25: 1.92,
      under25: 1.88
    },
    competicao: 'Brasileirão Série A',
    rodada: '38ª Rodada',
    estadio: 'Morumbi'
  },
  {
    id: '3',
    timeA: times[4], // Real Madrid
    timeB: times[5], // Barcelona
    esporte: 'futebol',
    dataHora: '2024-12-29T17:00:00Z',
    status: 'agendado',
    odds: {
      casa: 2.25,
      empate: 3.60,
      fora: 2.90,
      over25: 1.78,
      under25: 2.05
    },
    competicao: 'La Liga',
    rodada: '18ª Rodada',
    estadio: 'Santiago Bernabéu'
  },
  {
    id: '4',
    timeA: times[6], // Manchester City
    timeB: times[7], // Liverpool
    esporte: 'futebol',
    dataHora: '2024-12-27T16:30:00Z',
    status: 'finalizado',
    placarA: 2,
    placarB: 1,
    odds: {
      casa: 2.40,
      empate: 3.25,
      fora: 2.95
    },
    competicao: 'Premier League',
    rodada: '18ª Rodada',
    estadio: 'Etihad Stadium'
  }
];

// Tipsters mock
export const tipsters: Tipster[] = [
  {
    id: '1',
    nome: 'João Analista',
    avatar: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c00d57b4-8837-4572-b2b4-752ee35dad26.png',
    totalPalpites: 245,
    acertos: 167,
    erros: 78,
    taxa_acerto: 68.2,
    lucro_total: 1850.75,
    roi: 12.4,
    sequencia_atual: 5,
    melhor_sequencia: 12,
    especialidades: ['futebol', 'basquete']
  },
  {
    id: '2',
    nome: 'Maria Sports',
    avatar: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c5a7ddf8-fb04-45ba-9908-13fc57cc1f23.png',
    totalPalpites: 189,
    acertos: 134,
    erros: 55,
    taxa_acerto: 70.9,
    lucro_total: 2234.50,
    roi: 15.8,
    sequencia_atual: 8,
    melhor_sequencia: 15,
    especialidades: ['futebol', 'tenis']
  },
  {
    id: '3',
    nome: 'Pedro Bet',
    avatar: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6d1eee49-5fca-4ccc-b335-b069228b3491.png',
    totalPalpites: 312,
    acertos: 198,
    erros: 114,
    taxa_acerto: 63.5,
    lucro_total: 975.25,
    roi: 8.9,
    sequencia_atual: -2,
    melhor_sequencia: 9,
    especialidades: ['basquete', 'volei']
  }
];

// Palpites mock
export const palpites: Palpite[] = [
  {
    id: '1',
    jogoId: '1',
    jogo: jogos[0],
    tipoAposta: 'resultado_final',
    predicao: 'Palmeiras vence',
    descricao: 'Vitória do Palmeiras',
    analise: 'O Palmeiras vem em excelente fase, jogando em casa com apoio da torcida. Elenco mais qualificado e motivado para a última rodada do campeonato.',
    confianca: 4,
    odd: 2.10,
    stake: 7,
    status: 'pendente',
    tipster: 'João Analista',
    dataCriacao: '2024-12-27T10:30:00Z'
  },
  {
    id: '2',
    jogoId: '2',
    jogo: jogos[1],
    tipoAposta: 'over_under',
    predicao: 'Over 2.5 gols',
    descricao: 'Mais de 2.5 gols na partida',
    analise: 'Clássico sempre movimentado. Ambos os times precisam dos pontos e têm ataques fortes. Espera-se um jogo aberto e com gols.',
    confianca: 3,
    odd: 1.92,
    stake: 6,
    status: 'pendente',
    tipster: 'Maria Sports',
    dataCriacao: '2024-12-27T11:15:00Z'
  },
  {
    id: '3',
    jogoId: '3',
    jogo: jogos[2],
    tipoAposta: 'ambas_marcam',
    predicao: 'Ambas marcam - SIM',
    descricao: 'Ambos os times marcam',
    analise: 'El Clásico sempre é especial. Tanto Real Madrid quanto Barcelona têm ataques potentes e defesas que podem ser vazadas. Jogo equilibrado.',
    confianca: 5,
    odd: 1.75,
    stake: 8,
    status: 'pendente',
    tipster: 'João Analista',
    dataCriacao: '2024-12-27T09:45:00Z'
  },
  {
    id: '4',
    jogoId: '4',
    jogo: jogos[3],
    tipoAposta: 'resultado_final',
    predicao: 'Manchester City vence',
    descricao: 'Vitória do Manchester City',
    analise: 'City jogando em casa tem vantagem. Elenco mais consistente e Guardiola conhece bem como enfrentar o Liverpool.',
    confianca: 4,
    odd: 2.40,
    stake: 7,
    status: 'green',
    tipster: 'Maria Sports',
    dataCriacao: '2024-12-26T14:20:00Z',
    resultado: 'City 2x1 Liverpool',
    lucroPerda: 98.0
  }
];

// Estatísticas do dashboard
export const estatisticasDashboard: EstatisticasDashboard = {
  totalPalpites: 157,
  acertos: 98,
  erros: 45,
  pendentes: 14,
  taxaAcerto: 62.4,
  lucroTotal: 1247.85,
  roi: 11.8,
  sequenciaAtual: 3,
  melhorSequencia: 8,
  palpitesHoje: 6,
  jogosHoje: 12
};

// Funções utilitárias
export function getJogoById(id: string): Jogo | undefined {
  return jogos.find(jogo => jogo.id === id);
}

export function getPalpiteById(id: string): Palpite | undefined {
  return palpites.find(palpite => palpite.id === id);
}

export function getTipsterById(id: string): Tipster | undefined {
  return tipsters.find(tipster => tipster.id === id);
}

export function getPalpitesByStatus(status: 'pendente' | 'green' | 'red' | 'cancelado') {
  return palpites.filter(palpite => palpite.status === status);
}

export function getJogosByData(data: string) {
  return jogos.filter(jogo => jogo.dataHora.startsWith(data));
}

export function getJogosHoje() {
  const hoje = new Date().toISOString().split('T')[0];
  return getJogosByData(hoje);
}

export function getPalpitesRecentes(limit: number = 5) {
  return [...palpites]
    .sort((a, b) => new Date(b.dataCriacao).getTime() - new Date(a.dataCriacao).getTime())
    .slice(0, limit);
}