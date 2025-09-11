"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { tipsters } from '@/lib/data';
import { Tipster } from '@/lib/types';

function TipsterCard({ tipster, posicao }: { tipster: Tipster; posicao: number }) {
  const medalhas = { 1: '🥇', 2: '🥈', 3: '🥉' };
  const medalha = medalhas[posicao as keyof typeof medalhas] || `#${posicao}`;

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          {/* Position and Avatar */}
          <div className="flex flex-col items-center space-y-2">
            <div className="text-2xl font-bold">{medalha}</div>
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                {tipster.nome.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
          </div>

          {/* Tipster Info */}
          <div className="flex-1 space-y-4">
            <div>
              <h3 className="text-xl font-bold">{tipster.nome}</h3>
              <div className="flex items-center space-x-2 mt-1">
                {tipster.especialidades.map(esporte => (
                  <Badge key={esporte} variant="outline" className="text-xs">
                    {esporte === 'futebol' ? '⚽' : 
                     esporte === 'basquete' ? '🏀' : 
                     esporte === 'tenis' ? '🎾' : 
                     esporte === 'volei' ? '🏐' : '🏃'} {esporte}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{tipster.taxa_acerto}%</div>
                <div className="text-xs text-muted-foreground">Taxa de Acerto</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${tipster.roi >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {tipster.roi >= 0 ? '+' : ''}{tipster.roi}%
                </div>
                <div className="text-xs text-muted-foreground">ROI</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{tipster.totalPalpites}</div>
                <div className="text-xs text-muted-foreground">Palpites</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold ${tipster.sequencia_atual >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {tipster.sequencia_atual >= 0 ? '+' : ''}{tipster.sequencia_atual}
                </div>
                <div className="text-xs text-muted-foreground">Sequência</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Acertos vs Erros</span>
                <span className="text-green-600">{tipster.acertos}/{tipster.totalPalpites}</span>
              </div>
              <Progress value={(tipster.acertos / tipster.totalPalpites) * 100} className="h-2" />
            </div>

            {/* Additional Stats */}
            <div className="flex justify-between text-sm">
              <div>
                <span className="text-muted-foreground">Lucro Total: </span>
                <span className={`font-medium ${tipster.lucro_total >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  R$ {tipster.lucro_total.toFixed(2)}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Melhor Sequência: </span>
                <span className="font-medium text-primary">{tipster.melhor_sequencia}</span>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex flex-col space-y-2">
            <Button size="sm">
              <span className="mr-1">👁️</span>
              Ver Perfil
            </Button>
            <Button size="sm" variant="outline">
              <span className="mr-1">📊</span>
              Estatísticas
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TipsterTableRow({ tipster, posicao }: { tipster: Tipster; posicao: number }) {
  const medalhas = { 1: '🥇', 2: '🥈', 3: '🥉' };
  const medalha = medalhas[posicao as keyof typeof medalhas];

  return (
    <TableRow className="hover:bg-muted/50">
      <TableCell className="font-medium">
        <div className="flex items-center space-x-3">
          <span className="text-lg">{medalha || `#${posicao}`}</span>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">
              {tipster.nome.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <div className="font-medium">{tipster.nome}</div>
            <div className="text-xs text-muted-foreground">
              {tipster.especialidades.map(e => 
                e === 'futebol' ? '⚽' : 
                e === 'basquete' ? '🏀' : 
                e === 'tenis' ? '🎾' : 
                e === 'volei' ? '🏐' : '🏃'
              ).join(' ')}
            </div>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <div className="text-center">
          <div className="font-bold text-primary">{tipster.taxa_acerto}%</div>
          <div className="text-xs text-muted-foreground">
            {tipster.acertos}/{tipster.totalPalpites}
          </div>
        </div>
      </TableCell>
      <TableCell>
        <div className="text-center">
          <div className={`font-bold ${tipster.roi >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {tipster.roi >= 0 ? '+' : ''}{tipster.roi}%
          </div>
          <div className="text-xs text-muted-foreground">
            R$ {tipster.lucro_total.toFixed(2)}
          </div>
        </div>
      </TableCell>
      <TableCell className="text-center">
        <div className="font-bold">{tipster.totalPalpites}</div>
      </TableCell>
      <TableCell>
        <div className="text-center">
          <div className={`font-bold ${tipster.sequencia_atual >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {tipster.sequencia_atual >= 0 ? '+' : ''}{tipster.sequencia_atual}
          </div>
          <div className="text-xs text-muted-foreground">
            Max: {tipster.melhor_sequencia}
          </div>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex space-x-1">
          <Button size="sm" variant="outline">
            Ver Perfil
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}

export default function RankingsPage() {
  const [ordenacao, setOrdenacao] = useState<string>('taxa_acerto');
  const [filtroEsporte, setFiltroEsporte] = useState<string>('todos');
  const [busca, setBusca] = useState('');
  const [visualizacao, setVisualizacao] = useState<'cards' | 'table'>('cards');

  // Filter and sort tipsters
  let tipstersOrdenados = [...tipsters];

  // Filter by search
  if (busca) {
    tipstersOrdenados = tipstersOrdenados.filter(tipster =>
      tipster.nome.toLowerCase().includes(busca.toLowerCase()) ||
      tipster.especialidades.some(esp => esp.toLowerCase().includes(busca.toLowerCase()))
    );
  }

  // Filter by sport
  if (filtroEsporte !== 'todos') {
    tipstersOrdenados = tipstersOrdenados.filter(tipster =>
      tipster.especialidades.includes(filtroEsporte as any)
    );
  }

  // Sort
  switch (ordenacao) {
    case 'taxa_acerto':
      tipstersOrdenados.sort((a, b) => b.taxa_acerto - a.taxa_acerto);
      break;
    case 'roi':
      tipstersOrdenados.sort((a, b) => b.roi - a.roi);
      break;
    case 'lucro_total':
      tipstersOrdenados.sort((a, b) => b.lucro_total - a.lucro_total);
      break;
    case 'total_palpites':
      tipstersOrdenados.sort((a, b) => b.totalPalpites - a.totalPalpites);
      break;
    case 'sequencia_atual':
      tipstersOrdenados.sort((a, b) => b.sequencia_atual - a.sequencia_atual);
      break;
    default:
      break;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Rankings</h1>
          <p className="text-muted-foreground">
            Ranking dos melhores tipsters da plataforma
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={visualizacao === 'cards' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setVisualizacao('cards')}
          >
            <span className="mr-1">📋</span>
            Cards
          </Button>
          <Button
            variant={visualizacao === 'table' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setVisualizacao('table')}
          >
            <span className="mr-1">📊</span>
            Tabela
          </Button>
        </div>
      </div>

      {/* Top 3 Spotlight */}
      <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950 border-yellow-200 dark:border-yellow-800">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>🏆</span>
            <span>Top 3 Tipsters</span>
          </CardTitle>
          <CardDescription>
            Os 3 melhores tipsters por taxa de acerto
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {tipstersOrdenados.slice(0, 3).map((tipster, index) => (
              <div key={tipster.id} className="bg-background rounded-lg p-4 border">
                <div className="text-center space-y-3">
                  <div className="text-4xl">{index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}</div>
                  <div>
                    <h3 className="font-bold text-lg">{tipster.nome}</h3>
                    <p className="text-sm text-muted-foreground">
                      {tipster.especialidades.join(', ')}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Taxa de Acerto</span>
                      <span className="font-bold text-primary">{tipster.taxa_acerto}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>ROI</span>
                      <span className={`font-bold ${tipster.roi >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {tipster.roi >= 0 ? '+' : ''}{tipster.roi}%
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Palpites</span>
                      <span className="font-bold">{tipster.totalPalpites}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="flex-1">
              <Input
                placeholder="Buscar tipster ou especialidade..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                className="max-w-sm"
              />
            </div>
            
            <div className="flex gap-2">
              <Select value={ordenacao} onValueChange={setOrdenacao}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="taxa_acerto">Taxa de Acerto</SelectItem>
                  <SelectItem value="roi">ROI</SelectItem>
                  <SelectItem value="lucro_total">Lucro Total</SelectItem>
                  <SelectItem value="total_palpites">Total Palpites</SelectItem>
                  <SelectItem value="sequencia_atual">Sequência Atual</SelectItem>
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

      {/* Results */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Ranking Completo</h2>
        <p className="text-sm text-muted-foreground">
          {tipstersOrdenados.length} tipster(s) encontrado(s)
        </p>
      </div>

      {/* Tipsters List */}
      {visualizacao === 'cards' ? (
        <div className="space-y-4">
          {tipstersOrdenados.map((tipster, index) => (
            <TipsterCard key={tipster.id} tipster={tipster} posicao={index + 1} />
          ))}
        </div>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tipster</TableHead>
                <TableHead className="text-center">Taxa de Acerto</TableHead>
                <TableHead className="text-center">ROI</TableHead>
                <TableHead className="text-center">Palpites</TableHead>
                <TableHead className="text-center">Sequência</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tipstersOrdenados.map((tipster, index) => (
                <TipsterTableRow key={tipster.id} tipster={tipster} posicao={index + 1} />
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {tipstersOrdenados.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-lg font-semibold mb-2">Nenhum tipster encontrado</h3>
            <p className="text-muted-foreground mb-4">
              Não foram encontrados tipsters com os filtros aplicados.
            </p>
            <Button>
              <span className="mr-2">🔍</span>
              Limpar Filtros
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}