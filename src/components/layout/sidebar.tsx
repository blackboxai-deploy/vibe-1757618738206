"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

const navigation = [
  {
    name: 'Dashboard',
    href: '/',
    icon: '📊'
  },
  {
    name: 'Palpites',
    href: '/palpites',
    icon: '🎯'
  },
  {
    name: 'Jogos',
    href: '/jogos',
    icon: '⚽'
  },
  {
    name: 'Rankings',
    href: '/rankings',
    icon: '🏆'
  },
  {
    name: 'Estatísticas',
    href: '/estatisticas',
    icon: '📈'
  }
];

const sports = [
  { name: 'Futebol', icon: '⚽', count: 12 },
  { name: 'Basquete', icon: '🏀', count: 8 },
  { name: 'Tênis', icon: '🎾', count: 5 },
  { name: 'Vôlei', icon: '🏐', count: 3 },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={cn(
      "flex flex-col bg-card border-r border-border transition-all duration-300",
      isCollapsed ? "w-16" : "w-64"
    )}>
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!isCollapsed && (
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">P</span>
            </div>
            <span className="font-bold text-lg text-foreground">Palpites Pro</span>
          </Link>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8 p-0"
        >
          {isCollapsed ? '▶️' : '◀️'}
        </Button>
      </div>

      <ScrollArea className="flex-1 p-4">
        {/* Navigation */}
        <div className="space-y-2">
          {navigation.map((item) => (
            <Link key={item.name} href={item.href}>
              <Button
                variant={pathname === item.href ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start",
                  isCollapsed && "justify-center px-0"
                )}
              >
                <span className="text-lg mr-3">{item.icon}</span>
                {!isCollapsed && <span>{item.name}</span>}
              </Button>
            </Link>
          ))}
        </div>

        {!isCollapsed && (
          <>
            <Separator className="my-6" />
            
            {/* Sports */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground px-3">
                Esportes
              </h3>
              <div className="space-y-1">
                {sports.map((sport) => (
                  <div
                    key={sport.name}
                    className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-accent cursor-pointer"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-base">{sport.icon}</span>
                      <span className="text-sm text-foreground">{sport.name}</span>
                    </div>
                    <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
                      {sport.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="my-6" />

            {/* Quick Stats */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground px-3">
                Resumo Rápido
              </h3>
              <div className="space-y-2 px-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Taxa de Acerto</span>
                  <span className="text-green-600 font-medium">68.2%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Palpites Hoje</span>
                  <span className="text-primary font-medium">6</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">ROI</span>
                  <span className="text-green-600 font-medium">+12.4%</span>
                </div>
              </div>
            </div>
          </>
        )}
      </ScrollArea>

      {/* User info */}
      {!isCollapsed && (
        <div className="p-4 border-t border-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-medium">U</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                Usuário Pro
              </p>
              <p className="text-xs text-muted-foreground truncate">
                Premium Member
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}