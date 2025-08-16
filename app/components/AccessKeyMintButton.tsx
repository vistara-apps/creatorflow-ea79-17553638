"use client";

import React from "react";
import { useState } from "react";
import { Coins, Loader2, CheckCircle } from "lucide-react";

interface AccessKeyMintButtonProps {
  price: number;
  creatorHandle: string;
  onMint: () => Promise<void>;
  disabled?: boolean;
}

export function AccessKeyMintButton({ 
  price, 
  creatorHandle, 
  onMint, 
  disabled = false 
}: AccessKeyMintButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isMinted, setIsMinted] = useState(false);

  const handleMint = async () => {
    if (disabled || isLoading || isMinted) return;
    
    setIsLoading(true);
    try {
      await onMint();
      setIsMinted(true);
      setTimeout(() => setIsMinted(false), 3000);
    } catch (error) {
      console.error("Mint failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getButtonContent = () => {
    if (isMinted) {
      return (
        <>
          <CheckCircle className="w-4 h-4" />
          Access Granted!
        </>
      );
    }
    
    if (isLoading) {
      return (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Minting...
        </>
      );
    }
    
    return (
      <>
        <Coins className="w-4 h-4" />
        Buy Access Key - {price} ETH
      </>
    );
  };

  return (
    <button
      onClick={handleMint}
      disabled={disabled || isLoading || isMinted}
      className={`
        w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-150
        ${isMinted 
          ? 'bg-green-600 text-white' 
          : isLoading 
            ? 'bg-gray-600 text-white cursor-not-allowed' 
            : disabled
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-primary hover:bg-primary/90 text-white shadow-card hover:shadow-lg'
        }
      `}
    >
      {getButtonContent()}
    </button>
  );
}
