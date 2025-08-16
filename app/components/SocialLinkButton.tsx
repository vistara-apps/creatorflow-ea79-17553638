
"use client";

import { ExternalLink, MessageCircle, Link as LinkIcon } from "lucide-react";
import { useOpenUrl } from "@coinbase/onchainkit/minikit";

interface SocialLinkButtonProps {
  variant: "farcaster" | "x" | "link";
  href: string;
  children?: React.ReactNode;
}

export function SocialLinkButton({ variant, href, children }: SocialLinkButtonProps) {
  const openUrl = useOpenUrl();

  const handleClick = () => {
    openUrl(href);
  };

  const config = {
    farcaster: {
      icon: MessageCircle,
      label: "Farcaster",
      className: "text-purple-400 hover:text-purple-300"
    },
    x: {
      icon: ExternalLink,
      label: "X (Twitter)",
      className: "text-blue-400 hover:text-blue-300"
    },
    link: {
      icon: LinkIcon,
      label: "Link",
      className: "text-text-secondary hover:text-text-primary"
    }
  };

  const { icon: Icon, label, className } = config[variant];

  return (
    <button
      onClick={handleClick}
      className={`flex items-center gap-1 transition-colors duration-150 text-caption ${className}`}
      title={label}
    >
      <Icon size={16} />
      {children}
    </button>
  );
}
