import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Shield, Database, LayoutDashboard, Map, Menu, X, FileText } from "lucide-react";
import { useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Vue d'ensemble", icon: Shield },
    { path: "/architecture", label: "Architecture Cible", icon: Map },
    { path: "/datasets", label: "Jeux de Données", icon: Database },
    { path: "/dashboard", label: "Dashboard Specs", icon: LayoutDashboard },
    { path: "/roadmap", label: "Roadmap Ops", icon: Map },
    { path: "/documents", label: "Documents", icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 border-b border-sidebar-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg tracking-tight">Gov<span className="text-secondary">Program</span></span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-muted-foreground">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <a className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-4 border-secondary" 
                    : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
                )}>
                  <item.icon className={cn("w-5 h-5", isActive ? "text-secondary" : "text-muted-foreground")} />
                  {item.label}
                </a>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-sidebar-border">
          <div className="text-xs text-muted-foreground">
            <p className="font-semibold text-foreground mb-1">LogistiCorp x FastDeliver</p>
            <p>Programme de Fusion</p>
            <p>Janvier 2026</p>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-border bg-background">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-primary rounded-sm flex items-center justify-center">
            <Shield className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg">Gov<span className="text-secondary">Program</span></span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(true)} className="text-foreground">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-muted/20">
        <div className="container py-8 md:py-12 animate-in fade-in duration-500">
          {children}
        </div>
      </main>
    </div>
  );
}
