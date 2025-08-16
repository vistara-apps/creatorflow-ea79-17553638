
"use client";

import { MessageCircle, Users, Lock } from "lucide-react";
import { ChatRoom } from "../types";
import { useOpenUrl } from "@coinbase/onchainkit/minikit";

interface ChatLinkProps {
  chatRoom: ChatRoom;
  hasAccess?: boolean;
}

export function ChatLink({ chatRoom, hasAccess = false }: ChatLinkProps) {
  const openUrl = useOpenUrl();

  const handleJoinChat = () => {
    if (hasAccess) {
      // In a real app, this would open the actual chat interface
      openUrl(`https://warpcast.com/~/channel/${chatRoom.name.toLowerCase().replace(/\s+/g, '-')}`);
    }
  };

  return (
    <div className="card hover:shadow-modal transition-all duration-150 cursor-pointer" onClick={handleJoinChat}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-md">
          <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${hasAccess ? 'bg-accent/20' : 'bg-surface'}`}>
            <MessageCircle size={20} className={hasAccess ? 'text-accent' : 'text-text-secondary'} />
          </div>
          <div>
            <h4 className="text-body font-semibold text-text-primary">{chatRoom.name}</h4>
            <p className="text-caption text-text-secondary">{chatRoom.description}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-md">
          <div className="flex items-center gap-1 text-caption text-text-secondary">
            <Users size={14} />
            {chatRoom.memberCount}
          </div>
          {!hasAccess && <Lock size={16} className="text-text-secondary" />}
        </div>
      </div>
    </div>
  );
}
