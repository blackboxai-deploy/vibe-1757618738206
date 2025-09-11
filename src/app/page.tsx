"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { estatisticasDashboard, getPalpitesRecentes, getJogosHoje } from '@/lib/data';
import { Palpite, Jogo } from '@/lib/types';

function StatCard({ title, value, subtitle, icon, trend }: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: string;
  trend?: 'up' | 'down' | 'neutral';
}) {
  const trendColor = trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-muted-foreground';
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <span className="text-2xl">{icon}</span>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {subtitle && (
          <p className={`text-xs ${trendColor}`}>
            {subtitle}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function PalpiteCard({ palpite }: { palpite: Palpite }) {
  const statusColors: Record<string, string> = {
    pendente: 'bg-yellow-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    cancelado: 'bg-gray-500'
  };

  const statusTexts: Record<string, string> = {
    pendente: 'Pendente',
    green: 'Green ✓',
    red: 'Red ✗',
    cancelado: 'Cancelado'
  };

  const statusColor = statusColors[palpite.status];
  const statusText = statusTexts[palpite.status];

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h4 className="font-semibold text-sm">
                {palpite.jogo.timeA.nome} vs {palpite.jogo.timeB.nome}
              </h4>
              <Badge variant="outline" className="text-xs">
                {palpite.jogo.esporte}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              {palpite.predicao} • @{palpite.odd}
            </p>
            <div className="flex items-center space-x-2">
              {'⭐'.repeat(palpite.confianca)}
              <span className="text-xs text-muted-foreground">
                Stake {palpite.stake}/10
              </span>
            </div>
          </div>
          <Badge className={`${statusColor} text-white text-xs`}>
            {statusText}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Por {palpite.tipster}</span>
          <span>
            {new Date(palpite.dataCriacao).toLocaleDateString('pt-BR')}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

function JogoCard({ jogo }: { jogo: Jogo }) {
  const statusColors: Record<string, string> = {
    agendado: 'bg-blue-500',
    ao_vivo: 'bg-green-500 animate-pulse',
    finalizado: 'bg-gray-500',
    cancelado: 'bg-red-500'
  };

  const statusColor = statusColors[jogo.status];

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <Badge className={`${statusColor} text-white text-xs`}>
            {jogo.status === 'ao_vivo' ? 'AO VIVO' : jogo.status.toUpperCase()}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {jogo.competicao}
          </span>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="font-medium text-sm">{jogo.timeA.nome}</span>
            </div>
            <span className="text-lg font-bold">
              {jogo.placarA !== undefined ? jogo.placarA : '-'}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="font-medium text-sm">{jogo.timeB.nome}</span>
            </div>
            <span className="text-lg font-bold">
              {jogo.placarB !== undefined ? jogo.placarB : '-'}
            </span>
          </div>
        </div>

        {jogo.odds && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Odds: </span>
              <div className="space-x-2">
                <span>1: {jogo.odds.casa}</span>
                {jogo.odds.empate && <span>X: {jogo.odds.empate}</span>}
                <span>2: {jogo.odds.fora}</span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-2 text-xs text-muted-foreground text-center">
          {new Date(jogo.dataHora).toLocaleDateString('pt-BR')} às {new Date(jogo.dataHora).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const stats = estatisticasDashboard;
  const palpitesRecentes = getPalpitesRecentes(4);
  const jogosHoje = getJogosHoje();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Visão geral dos seus palpites e estatísticas
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <span className="mr-2">📊</span>
            Relatório
          </Button>
          <Button>
            <span className="mr-2">🎯</span>
            Novo Palpite
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Taxa de Acerto"
          value={`${stats.taxaAcerto}%`}
          subtitle="+5.2% vs mês passado"
          icon="🎯"
          trend="up"
        />
        <StatCard
          title="ROI"
          value={`+${stats.roi}%`}
          subtitle={`Lucro: R$ ${stats.lucroTotal.toFixed(2)}`}
          icon="💰"
          trend="up"
        />
        <StatCard
          title="Sequência Atual"
          value={stats.sequenciaAtual > 0 ? `+${stats.sequenciaAtual}` : stats.sequenciaAtual}
          subtitle={`Melhor: ${stats.melhorSequencia}`}
          icon="🔥"
          trend={stats.sequenciaAtual > 0 ? "up" : "neutral"}
        />
        <StatCard
          title="Palpites Hoje"
          value={stats.palpitesHoje}
          subtitle={`${stats.jogosHoje} jogos disponíveis`}
          icon="📅"
          trend="neutral"
        />
      </div>

      {/* Performance Overview */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span>📈</span>
              <span>Performance Geral</span>
            </CardTitle>
            <CardDescription>
              Visão geral dos seus resultados
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Acertos</span>
                <span className="font-medium text-green-600">{stats.acertos}</span>
              </div>
              <Progress value={(stats.acertos / stats.totalPalpites) * 100} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Erros</span>
                <span className="font-medium text-red-600">{stats.erros}</span>
              </div>
              <Progress value={(stats.erros / stats.totalPalpites) * 100} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Pendentes</span>
                <span className="font-medium text-yellow-600">{stats.pendentes}</span>
              </div>
              <Progress value={(stats.pendentes / stats.totalPalpites) * 100} className="h-2" />
            </div>

            <Separator />
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total de Palpites</span>
              <span className="text-2xl font-bold">{stats.totalPalpites}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <span>🏆</span>
              <span>Ranking Pessoal</span>
            </CardTitle>
            <CardDescription>
              Sua posição entre os tipsters
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">#2</div>
              <p className="text-sm text-muted-foreground">
                Entre todos os tipsters
              </p>
            </div>
            
            <Separator />
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Posição no mês</span>
                <span className="font-medium">#1 🥇</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Especialidade</span>
                <span className="font-medium">Futebol ⚽</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Pontos</span>
                <span className="font-medium text-primary">2,847</span>
              </div>
            </div>

            <Button className="w-full" variant="outline">
              Ver Ranking Completo
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Tips */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="flex items-center space-x-2">
              <span>🎯</span>
              <span>Palpites Recentes</span>
            </CardTitle>
            <Button variant="ghost" size="sm">
              Ver todos
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {palpitesRecentes.map((palpite) => (
              <PalpiteCard key={palpite.id} palpite={palpite} />
            ))}
          </CardContent>
        </Card>

        {/* Today's Games */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="flex items-center space-x-2">
              <span>⚽</span>
              <span>Jogos de Hoje</span>
            </CardTitle>
            <Button variant="ghost" size="sm">
              Ver todos
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {jogosHoje.slice(0, 3).map((jogo) => (
              <JogoCard key={jogo.id} jogo={jogo} />
            ))}
            {jogosHoje.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Nenhum jogo agendado para hoje</p>
                <Button className="mt-4" size="sm">
                  <span className="mr-2">⚽</span>
                  Adicionar Jogo
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}