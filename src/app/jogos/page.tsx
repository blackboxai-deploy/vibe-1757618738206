"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { jogos } from '@/lib/data';
import { Jogo } from '@/lib/types';

function JogoDetailCard({ jogo }: { jogo: Jogo }) {
  const statusConfig = {
    agendado: { color: 'bg-blue-500', text: 'Agendado', icon: '📅' },
    ao_vivo: { color: 'bg-green-500 animate-pulse', text: 'AO VIVO', icon: '🔴' },
    finalizado: { color: 'bg-gray-600', text: 'Finalizado', icon: '✅' },
    cancelado: { color: 'bg-red-500', text: 'Cancelado', icon: '🚫' }
  }[jogo.status];

  const esporteIcon = {
    futebol: '⚽',
    basquete: '🏀',
    tenis: '🎾',
    volei: '🏐',
    futsal: '🥅'
  }[jogo.esporte];

  const dataJogo = new Date(jogo.dataHora);
  const agora = new Date();
  const isFuturo = dataJogo > agora;

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">{esporteIcon}</div>
            <div>
              <CardTitle className="text-lg">{jogo.competicao}</CardTitle>
              <CardDescription className="flex items-center space-x-2 mt-1">
                {jogo.rodada && <span>{jogo.rodada}</span>}
                {jogo.estadio && (
                  <>
                    <span>•</span>
                    <span>{jogo.estadio}</span>
                  </>
                )}
              </CardDescription>
            </div>
          </div>
          <Badge className={`${statusConfig.color} text-white`}>
            {statusConfig.icon} {statusConfig.text}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Teams and Score */}
        <div className="bg-muted rounded-lg p-4">
          <div className="space-y-3">
            {/* Team A */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                  {jogo.timeA.sigla}
                </div>
                <span className="font-medium">{jogo.timeA.nome}</span>
                {jogo.timeA.pais && (
                  <Badge variant="outline" className="text-xs">
                    {jogo.timeA.pais}
                  </Badge>
                )}
              </div>
              <div className="text-2xl font-bold">
                {jogo.placarA !== undefined ? jogo.placarA : '-'}
              </div>
            </div>
            
            {/* VS Divider */}
            <div className="text-center">
              <Separator className="mb-2" />
              <span className="text-xs text-muted-foreground bg-background px-2">VS</span>
              <Separator className="mt-2" />
            </div>
            
            {/* Team B */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground text-xs font-bold">
                  {jogo.timeB.sigla}
                </div>
                <span className="font-medium">{jogo.timeB.nome}</span>
                {jogo.timeB.pais && (
                  <Badge variant="outline" className="text-xs">
                    {jogo.timeB.pais}
                  </Badge>
                )}
              </div>
              <div className="text-2xl font-bold">
                {jogo.placarB !== undefined ? jogo.placarB : '-'}
              </div>
            </div>
          </div>
        </div>

        {/* Game Info */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Data</span>
              <span className="font-medium">
                {dataJogo.toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric'
                })}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Horário</span>
              <span className="font-medium">
                {dataJogo.toLocaleTimeString('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Esporte</span>
              <span className="font-medium capitalize">{jogo.esporte}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className="font-medium">{statusConfig.text}</span>
            </div>
          </div>
        </div>

        {/* Odds Section */}
        {jogo.odds && (
          <>
            <Separator />
            <div>
              <h4 className="font-medium mb-3 flex items-center space-x-2">
                <span>💰</span>
                <span>Odds</span>
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Casa (1)</span>
                    <span className="font-bold text-green-600">@{jogo.odds.casa}</span>
                  </div>
                  {jogo.odds.empate && (
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Empate (X)</span>
                      <span className="font-bold text-yellow-600">@{jogo.odds.empate}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Fora (2)</span>
                    <span className="font-bold text-blue-600">@{jogo.odds.fora}</span>
                  </div>
                </div>
                {(jogo.odds.over25 || jogo.odds.under25) && (
                  <div className="space-y-2">
                    {jogo.odds.over25 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Over 2.5</span>
                        <span className="font-bold text-orange-600">@{jogo.odds.over25}</span>
                      </div>
                    )}
                    {jogo.odds.under25 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Under 2.5</span>
                        <span className="font-bold text-purple-600">@{jogo.odds.under25}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* Time indicator */}
        <div className="text-center">
          {jogo.status === 'agendado' && isFuturo && (
            <p className="text-sm text-muted-foreground">
              ⏰ Começa em{' '}
              {Math.ceil((dataJogo.getTime() - agora.getTime()) / (1000 * 60 * 60))} horas
            </p>
          )}
          {jogo.status === 'ao_vivo' && (
            <p className="text-sm text-green-600 font-medium animate-pulse">
              🔴 Jogo em andamento
            </p>
          )}
          {jogo.status === 'finalizado' && (
            <p className="text-sm text-muted-foreground">
              ✅ Finalizado há{' '}
              {Math.floor((agora.getTime() - dataJogo.getTime()) / (1000 * 60 * 60))} horas
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <span className="mr-1">📊</span> Estatísticas
            </Button>
            <Button variant="ghost" size="sm">
              <span className="mr-1">📝</span> Histórico
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <span className="mr-1">🎯</span> Criar Palpite
            </Button>
            <Button variant="default" size="sm">
              Ver Detalhes
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function JogosPage() {
  const [filtroStatus, setFiltroStatus] = useState<string>('todos');
  const [filtroEsporte, setFiltroEsporte] = useState<string>('todos');
  const [filtroData, setFiltroData] = useState<string>('todos');
  const [busca, setBusca] = useState('');

  // Filter jogos
  const jogosFiltrados = jogos.filter(jogo => {
    const matchStatus = filtroStatus === 'todos' || jogo.status === filtroStatus;
    const matchEsporte = filtroEsporte === 'todos' || jogo.esporte === filtroEsporte;
    const matchBusca = busca === '' || 
      jogo.timeA.nome.toLowerCase().includes(busca.toLowerCase()) ||
      jogo.timeB.nome.toLowerCase().includes(busca.toLowerCase()) ||
      jogo.competicao.toLowerCase().includes(busca.toLowerCase());

    let matchData = true;
    if (filtroData !== 'todos') {
      const hoje = new Date();
      const dataJogo = new Date(jogo.dataHora);
      
      if (filtroData === 'hoje') {
        matchData = dataJogo.toDateString() === hoje.toDateString();
      } else if (filtroData === 'amanha') {
        const amanha = new Date(hoje);
        amanha.setDate(hoje.getDate() + 1);
        matchData = dataJogo.toDateString() === amanha.toDateString();
      } else if (filtroData === 'semana') {
        const proximaSemana = new Date(hoje);
        proximaSemana.setDate(hoje.getDate() + 7);
        matchData = dataJogo >= hoje && dataJogo <= proximaSemana;
      }
    }
    
    return matchStatus && matchEsporte && matchBusca && matchData;
  });

  // Quick stats
  const stats = {
    total: jogos.length,
    hoje: jogos.filter(j => new Date(j.dataHora).toDateString() === new Date().toDateString()).length,
    aoVivo: jogos.filter(j => j.status === 'ao_vivo').length,
    agendados: jogos.filter(j => j.status === 'agendado').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Jogos</h1>
          <p className="text-muted-foreground">
            Acompanhe todos os jogos e crie seus palpites
          </p>
        </div>
        <Button>
          <span className="mr-2">⚽</span>
          Adicionar Jogo
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <span className="text-2xl">📊</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Hoje</p>
                <p className="text-2xl font-bold text-blue-600">{stats.hoje}</p>
              </div>
              <span className="text-2xl">📅</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Ao Vivo</p>
                <p className="text-2xl font-bold text-green-600">{stats.aoVivo}</p>
              </div>
              <span className="text-2xl">🔴</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Agendados</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.agendados}</p>
              </div>
              <span className="text-2xl">⏰</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Buscar por times, competições..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="max-w-sm"
              />
            </div>
            
            <div className="flex gap-2 flex-wrap">
              <Select value={filtroStatus} onValueChange={setFiltroStatus}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos Status</SelectItem>
                  <SelectItem value="agendado">Agendados</SelectItem>
                  <SelectItem value="ao_vivo">Ao Vivo</SelectItem>
                  <SelectItem value="finalizado">Finalizados</SelectItem>
                  <SelectItem value="cancelado">Cancelados</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filtroEsporte} onValueChange={setFiltroEsporte}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos Esportes</SelectItem>
                  <SelectItem value="futebol">Futebol</SelectItem>
                  <SelectItem value="basquete">Basquete</SelectItem>
                  <SelectItem value="tenis">Tênis</SelectItem>
                  <SelectItem value="volei">Vôlei</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filtroData} onValueChange={setFiltroData}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todas Datas</SelectItem>
                  <SelectItem value="hoje">Hoje</SelectItem>
                  <SelectItem value="amanha">Amanhã</SelectItem>
                  <SelectItem value="semana">Próxima Semana</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Games List */}
      <Tabs defaultValue="grid" className="w-full">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="grid">Grade</TabsTrigger>
            <TabsTrigger value="list">Lista</TabsTrigger>
          </TabsList>
          
          <div className="text-sm text-muted-foreground">
            {jogosFiltrados.length} jogo(s) encontrado(s)
          </div>
        </div>

        <TabsContent value="grid" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {jogosFiltrados.map((jogo) => (
              <JogoDetailCard key={jogo.id} jogo={jogo} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <div className="space-y-4">
            {jogosFiltrados.map((jogo) => (
              <JogoDetailCard key={jogo.id} jogo={jogo} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {jogosFiltrados.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-6xl mb-4">⚽</div>
            <h3 className="text-lg font-semibold mb-2">Nenhum jogo encontrado</h3>
            <p className="text-muted-foreground mb-4">
              Não foram encontrados jogos com os filtros aplicados.
            </p>
            <Button>
              <span className="mr-2">⚽</span>
              Adicionar Novo Jogo
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}