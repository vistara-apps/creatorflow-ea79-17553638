
"use client";

import { Creator } from "../types";
import { Users, MessageCircle, TrendingUp } from "lucide-react";
import { TokenGateStatus } from "./TokenGateStatus";
import { SocialLinkButton } from "./SocialLinkButton";

interface CreatorProfileCardProps {
  creator: Creator;
  userHasAccess?: boolean;
  onViewProfile?: () => void;
}

export function CreatorProfileCard({ creator, userHasAccess = false, onViewProfile }: CreatorProfileCardProps) {
  return (
    <div className="card hover:shadow-modal transition-all duration-150 animate-fade-in">
      <div className="flex gap-lg">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img
            src={creator.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${creator.handle}`}
            alt={creator.handle}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <TokenGateStatus 
            variant={userHasAccess ? "active" : "locked"} 
            className="absolute -bottom-1 -right-1"
          />
        </div>

        {/* Profile Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-md">
            <div>
              <h3 className="text-heading text-text-primary font-semibold">@{creator.handle}</h3>
              <div className="flex items-center gap-lg mt-1">
                <span className="flex items-center gap-1 text-caption text-text-secondary">
                  <Users size={14} />
                  {creator.followers?.toLocaleString()} followers
                </span>
                <span className="flex items-center gap-1 text-caption text-text-secondary">
                  <MessageCircle size={14} />
                  {creator.chatRooms?.length || 0} rooms
                </span>
              </div>
            </div>
            <SocialLinkButton variant="farcaster" href={`https://warpcast.com/${creator.handle}`} />
          </div>

          <p className="text-body text-text-secondary mb-lg leading-relaxed">{creator.bio}</p>

          {/* Action Buttons */}
          <div className="flex gap-md">
            <button 
              onClick={onViewProfile}
              className="btn-primary flex-1"
            >
              {userHasAccess ? "Enter Community" : "View Profile"}
            </button>
            <button className="btn-secondary">
              <TrendingUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
