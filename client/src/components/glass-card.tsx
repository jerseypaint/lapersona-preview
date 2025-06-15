import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  animated?: boolean;
  blur?: 'sm' | 'md' | 'lg' | 'xl';
}

export function GlassCard({ 
  children, 
  className, 
  glow = false, 
  animated = true,
  blur = 'md'
}: GlassCardProps) {
  const blurClasses = {
    sm: 'backdrop-blur-sm',
    md: 'backdrop-blur-md', 
    lg: 'backdrop-blur-lg',
    xl: 'backdrop-blur-xl'
  };

  return (
    <div className={cn(
      "relative",
      // Glass morphism base
      "bg-white/10 dark:bg-black/20",
      "border border-white/20 dark:border-white/10",
      blurClasses[blur],
      "rounded-2xl",
      // Shadows and depth
      "shadow-xl shadow-black/5 dark:shadow-black/20",
      // Glow effect
      glow && [
        "before:absolute before:inset-0 before:rounded-2xl",
        "before:bg-gradient-to-r before:from-purple-500/20 before:via-blue-500/20 before:to-cyan-500/20",
        "before:blur-xl before:-z-10",
        "after:absolute after:inset-0 after:rounded-2xl",
        "after:bg-gradient-to-r after:from-purple-500/10 after:via-blue-500/10 after:to-cyan-500/10",
        "after:-z-10"
      ],
      // Animations
      animated && [
        "transition-all duration-500 ease-out",
        "hover:scale-[1.02] hover:shadow-2xl",
        "hover:bg-white/15 dark:hover:bg-black/25",
        "hover:border-white/30 dark:hover:border-white/20"
      ],
      className
    )}>
      {children}
    </div>
  );
}

export function HolographicCard({ 
  children, 
  className 
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn(
      "relative group",
      "bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20",
      "border border-transparent",
      "rounded-2xl overflow-hidden",
      "transition-all duration-700 ease-out",
      "hover:scale-105",
      className
    )}>
      {/* Animated gradient border */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 opacity-75 blur-sm group-hover:opacity-100 transition-opacity duration-500 -z-10" />
      <div className="absolute inset-[1px] rounded-2xl bg-black/90 backdrop-blur-xl" />
      
      {/* Holographic shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
      
      <div className="relative z-10 p-6">
        {children}
      </div>
    </div>
  );
}