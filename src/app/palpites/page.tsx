"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { palpites, estatisticasDashboard } from '@/lib/data';
import { Palpite } from '@/lib/types';

function PalpiteDetailCard({ palpite }: { palpite: Palpite }) {
  const statusConfig = {
    pendente: { color: 'bg-yellow-500', text: 'Pendente', icon: '⏳' },
    green: { color: 'bg-green-500', text: 'Green', icon: '✅' },
    red: { color: 'bg-red-500', text: 'Red', icon: '❌' },
    cancelado: { color: 'bg-gray-500', text: 'Cancelado', icon: '🚫' }
  }[palpite.status];

  const esporteIcon = {
    futebol: '⚽',
    basquete: '🏀',
    tenis: '🎾',
    volei: '🏐',
    futsal: '🥅'
  }[palpite.jogo.esporte];

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">{esporteIcon}</div>
            <div>
              <CardTitle className="text-lg">
                {palpite.jogo.timeA.nome} vs {palpite.jogo.timeB.nome}
              </CardTitle>
              <CardDescription className="flex items-center space-x-2 mt-1">
                <span>{palpite.jogo.competicao}</span>
                <span>•</span>
                <span>{new Date(palpite.jogo.dataHora).toLocaleDateString('pt-BR')}</span>
              </CardDescription>
            </div>
          </div>
          <Badge className={`${statusConfig.color} text-white`}>
            {statusConfig.icon} {statusConfig.text}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Palpite Info */}
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">PALPITE</span>
            <div className="flex items-center space-x-2">
              <div className="flex">
                {'⭐'.repeat(palpite.confianca)}
                {'☆'.repeat(5 - palpite.confianca)}
              </div>
              <Badge variant="outline">Stake {palpite.stake}/10</Badge>
            </div>
          </div>
          <h3 className="font-semibold text-lg">{palpite.predicao}</h3>
          <p className="text-sm text-muted-foreground mt-1">{palpite.descricao}</p>
        </div>

        {/* Análise */}
        <div>
          <h4 className="font-medium mb-2 flex items-center space-x-2">
            <span>📋</span>
            <span>Análise</span>
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {palpite.analise}
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4 pt-2">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">Odd</span>
              <span className="text-sm font-medium">@{palpite.odd}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">Tipo</span>
              <span className="text-sm font-medium capitalize">
                {palpite.tipoAposta.replace('_', ' ')}
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">Tipster</span>
              <span className="text-sm font-medium">{palpite.tipster}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">Data</span>
              <span className="text-sm font-medium">
                {new Date(palpite.dataCriacao).toLocaleDateString('pt-BR')}
              </span>
            </div>
          </div>
        </div>

        {/* Result section for completed tips */}
        {palpite.status !== 'pendente' && (
          <div className={`rounded-lg p-3 border ${
            palpite.status === 'green' 
              ? 'bg-green-50 border-green-200 dark:bg-green-900/20' 
              : 'bg-red-50 border-red-200 dark:bg-red-900/20'
          }`}>
            <div className="flex items-center justify-between">
              <span className="font-medium">
                {palpite.status === 'green' ? '🎉 Resultado' : '😔 Resultado'}
              </span>
              {palpite.lucroPerda && (
                <span className={`font-bold ${
                  palpite.lucroPerda > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {palpite.lucroPerda > 0 ? '+' : ''}R$ {palpite.lucroPerda.toFixed(2)}
                </span>
              )}
            </div>
            {palpite.resultado && (
              <p className="text-sm text-muted-foreground mt-1">
                {palpite.resultado}
              </p>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <span className="mr-1">👍</span> Curtir
            </Button>
            <Button variant="ghost" size="sm">
              <span className="mr-1">💬</span> Comentar
            </Button>
            <Button variant="ghost" size="sm">
              <span className="mr-1">📤</span> Compartilhar
            </Button>
          </div>
          <Button variant="outline" size="sm">
            Ver Detalhes
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function PalpitesPage() {
  const [filtroStatus, setFiltroStatus] = useState<string>('todos');
  const [filtroEsporte, setFiltroEsporte] = useState<string>('todos');
  const [busca, setBusca] = useState('');

  // Filter palpites
  const palpitesFiltrados = palpites.filter(palpite => {
    const matchStatus = filtroStatus === 'todos' || palpite.status === filtroStatus;
    const matchEsporte = filtroEsporte === 'todos' || palpite.jogo.esporte === filtroEsporte;
    const matchBusca = busca === '' || 
      palpite.jogo.timeA.nome.toLowerCase().includes(busca.toLowerCase()) ||
      palpite.jogo.timeB.nome.toLowerCase().includes(busca.toLowerCase()) ||
      palpite.predicao.toLowerCase().includes(busca.toLowerCase());
    
    return matchStatus && matchEsporte && matchBusca;
  });

  const stats = estatisticasDashboard;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Palpites</h1>
          <p className="text-muted-foreground">
            Gerencie e acompanhe todos os seus palpites
          </p>
        </div>
        <Button>
          <span className="mr-2">🎯</span>
          Criar Palpite
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{stats.totalPalpites}</p>
              </div>
              <span className="text-2xl">📊</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Green</p>
                <p className="text-2xl font-bold text-green-600">{stats.acertos}</p>
              </div>
              <span className="text-2xl">✅</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Red</p>
                <p className="text-2xl font-bold text-red-600">{stats.erros}</p>
              </div>
              <span className="text-2xl">❌</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Taxa</p>
                <p className="text-2xl font-bold text-primary">{stats.taxaAcerto}%</p>
              </div>
              <span className="text-2xl">🎯</span>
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
                placeholder="Buscar por times, palpites..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="max-w-sm"
              />
            </div>
            
            <div className="flex gap-2">
              <Select value={filtroStatus} onValueChange={setFiltroStatus}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos Status</SelectItem>
                  <SelectItem value="pendente">Pendentes</SelectItem>
                  <SelectItem value="green">Green</SelectItem>
                  <SelectItem value="red">Red</SelectItem>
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
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="grid" className="w-full">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="grid">Grade</TabsTrigger>
            <TabsTrigger value="list">Lista</TabsTrigger>
          </TabsList>
          
          <div className="text-sm text-muted-foreground">
            {palpitesFiltrados.length} palpite(s) encontrado(s)
          </div>
        </div>

        <TabsContent value="grid" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {palpitesFiltrados.map((palpite) => (
              <PalpiteDetailCard key={palpite.id} palpite={palpite} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          <div className="space-y-4">
            {palpitesFiltrados.map((palpite) => (
              <PalpiteDetailCard key={palpite.id} palpite={palpite} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {palpitesFiltrados.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-lg font-semibold mb-2">Nenhum palpite encontrado</h3>
            <p className="text-muted-foreground mb-4">
              Não foram encontrados palpites com os filtros aplicados.
            </p>
            <Button>
              <span className="mr-2">🎯</span>
              Criar Primeiro Palpite
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}