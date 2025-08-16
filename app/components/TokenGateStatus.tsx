
"use client";

import { Lock, Unlock, CheckCircle } from "lucide-react";
import { cn } from "../lib/utils";

interface TokenGateStatusProps {
  variant: "active" | "inactive" | "locked";
  className?: string;
}

export function TokenGateStatus({ variant, className }: TokenGateStatusProps) {
  const config = {
    active: {
      icon: CheckCircle,
      bgColor: "bg-accent",
      textColor: "text-bg",
      title: "Access Granted"
    },
    inactive: {
      icon: Unlock,
      bgColor: "bg-surface",
      textColor: "text-text-secondary",
      title: "No Access Required"
    },
    locked: {
      icon: Lock,
      bgColor: "bg-primary",
      textColor: "text-white",
      title: "Token Required"
    }
  };

  const { icon: Icon, bgColor, textColor, title } = config[variant];

  return (
    <div 
      className={cn(
        "flex items-center justify-center w-6 h-6 rounded-full transition-all duration-150",
        bgColor,
        className
      )}
      title={title}
    >
      <Icon size={12} className={textColor} />
    </div>
  );
}
