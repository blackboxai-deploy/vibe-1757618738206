"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

export function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-card border-b border-border">
      {/* Left side - Search and breadcrumb */}
      <div className="flex items-center space-x-4 flex-1">
        <div className="relative w-80">
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
            🔍
          </span>
          <Input
            placeholder="Buscar palpites, jogos ou tipsters..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        {/* Quick filters */}
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
            Hoje
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-accent">
            Futebol
          </Badge>
          <Badge variant="outline" className="cursor-pointer hover:bg-accent">
            Alta Confiança
          </Badge>
        </div>
      </div>

      {/* Right side - Notifications, theme toggle, user menu */}
      <div className="flex items-center space-x-4">
        {/* Live indicator */}
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-muted-foreground">3 jogos ao vivo</span>
        </div>

        {/* Notifications */}
        <Button variant="ghost" size="sm" className="relative">
          <span className="text-lg">🔔</span>
          <Badge
            variant="destructive"
            className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs flex items-center justify-center"
          >
            5
          </Badge>
        </Button>

        {/* Theme toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleTheme}
        >
          <span className="text-lg">
            {theme === 'dark' ? '☀️' : '🌙'}
          </span>
        </Button>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground text-sm font-medium">U</span>
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium">Usuário Pro</p>
                <p className="text-xs text-muted-foreground">Premium</p>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem>
              <span className="mr-2">👤</span>
              Meu Perfil
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span className="mr-2">📊</span>
              Minhas Estatísticas
            </DropdownMenuItem>
            <DropdownMenuItem>
              <span className="mr-2">⚙️</span>
              Configurações
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <span className="mr-2">💎</span>
              Upgrade para Pro
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">
              <span className="mr-2">🚪</span>
              Sair
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Quick actions */}
        <div className="flex items-center space-x-2 pl-4 border-l border-border">
          <Button size="sm" variant="outline">
            <span className="mr-1">📝</span>
            Novo Palpite
          </Button>
          <Button size="sm">
            <span className="mr-1">⚽</span>
            Novo Jogo
          </Button>
        </div>
      </div>
    </header>
  );
}