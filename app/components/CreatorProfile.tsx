"use client";

import React from "react";
import { useState } from "react";
import { Users, ExternalLink } from "lucide-react";
import { CreatorProfileCard } from "./CreatorProfileCard";
import { TokenGateStatus } from "./TokenGateStatus";
import { BondingCurveChart } from "./BondingCurveChart";
import { AccessKeyMintButton } from "./AccessKeyMintButton";
import { ChatLink } from "./ChatLink";
import { SocialLinkButton } from "./SocialLinkButton";

interface Creator {
  userId: string;
  handle: string;
  bio: string;
  tokenAddress: string;
  bondingCurveAddress: string;
  avatar?: string;
  followers?: number;
}

interface BondingCurveData {
  supply: number;
  price: number;
}

interface CreatorProfileProps {
  creator: Creator;
  bondingCurveData: BondingCurveData;
  hasAccess: boolean;
  onMint: () => Promise<void>;
  onJoinChat: () => void;
}

export function CreatorProfile({ 
  creator, 
  bondingCurveData, 
  hasAccess, 
  onMint, 
  onJoinChat 
}: CreatorProfileProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleMint = async () => {
    setIsLoading(true);
    try {
      await onMint();
    } catch (error) {
      console.error("Mint failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <CreatorProfileCard creator={creator} />
      
      <TokenGateStatus 
        variant={hasAccess ? "active" : "locked"}
        tokenCount={hasAccess ? 1 : 0}
        requiredTokens={1}
      />

      <div className="bg-surface rounded-lg p-6 space-y-4">
        <h3 className="text-heading text-text-primary">Access Key Pricing</h3>
        <BondingCurveChart 
          data={[
            { supply: 0, price: 0.001 },
            { supply: 100, price: 0.005 },
            { supply: 200, price: bondingCurveData.price },
            { supply: 300, price: 0.02 },
            { supply: 400, price: 0.035 },
            { supply: 500, price: 0.055 }
          ]} 
          currentPrice={bondingCurveData.price} 
        />
        <div className="text-caption text-text-secondary">
          Current supply: {bondingCurveData.supply} keys
        </div>
      </div>

      {!hasAccess ? (
        <div className="bg-surface rounded-lg p-6 space-y-4">
          <h3 className="text-heading text-text-primary">Join the Community</h3>
          <p className="text-body text-text-secondary">
            Purchase an access key to join exclusive chat rooms and connect with {creator.handle} and their community.
          </p>
          <AccessKeyMintButton 
            price={bondingCurveData.price} 
            creatorHandle={creator.handle}
            onMint={handleMint}
            disabled={isLoading}
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-surface rounded-lg p-6">
            <h3 className="text-heading text-text-primary mb-4">Welcome to the Community!</h3>
            <ChatLink 
              roomName={`${creator.handle}'s Exclusive Chat`}
              memberCount={42}
              onClick={onJoinChat}
            />
          </div>
          
          <div className="bg-surface rounded-lg p-6">
            <h3 className="text-heading text-text-primary mb-4">Connect with {creator.handle}</h3>
            <div className="flex gap-2">
              <SocialLinkButton 
                variant="farcaster" 
                href={`https://warpcast.com/${creator.handle}`}
              />
              <SocialLinkButton 
                variant="x" 
                href={`https://x.com/${creator.handle}`}
              />
              <SocialLinkButton 
                variant="link" 
                href={`https://${creator.handle}.com`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
