"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useMemo, useState, useCallback } from "react";
import { AppShell } from "./components/AppShell";
import { CreatorProfileCard } from "./components/CreatorProfileCard";
import { TokenGateStatus } from "./components/TokenGateStatus";
import { BondingCurveChart } from "./components/BondingCurveChart";
import { AccessKeyMintButton } from "./components/AccessKeyMintButton";
import { ChatLink } from "./components/ChatLink";
import { SocialLinkButton } from "./components/SocialLinkButton";

// Mock data for demonstration
const mockCreator = {
  userId: "1",
  handle: "creator.eth",
  bio: "Building the future of creator communities on Base",
  tokenAddress: "0x1234567890123456789012345678901234567890",
  bondingCurveAddress: "0x0987654321098765432109876543210987654321",
  avatar: "https://via.placeholder.com/100",
  followers: 1250,
  accessPrice: 0.01
};

const mockBondingCurveData = [
  { supply: 0, price: 0.001 },
  { supply: 100, price: 0.005 },
  { supply: 200, price: 0.01 },
  { supply: 300, price: 0.02 },
  { supply: 400, price: 0.035 },
  { supply: 500, price: 0.055 }
];

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const handleMintAccessKey = async () => {
    setIsLoading(true);
    try {
      // Simulate minting process
      await new Promise(resolve => setTimeout(resolve, 2000));
      setHasAccess(true);
    } catch (error) {
      console.error("Mint failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="text-accent text-sm font-medium hover:text-accent/80 transition-colors"
        >
          + Save Frame
        </button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center space-x-1 text-sm font-medium text-green-500 animate-fade-in">
          <span>✓ Saved</span>
        </div>
      );
    }

    return null;
  }, [context, frameAdded, handleAddFrame]);

  return (
    <AppShell>
      <div className="w-full max-w-md mx-auto px-4 py-3">
        <header className="flex justify-between items-center mb-6">
          <div>
            <Wallet className="z-10">
              <ConnectWallet>
                <Name className="text-inherit" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
          </div>
          <div>{saveFrameButton}</div>
        </header>

        <main className="space-y-6">
          <CreatorProfileCard creator={mockCreator} />
          
          <TokenGateStatus 
            variant={hasAccess ? "active" : "locked"}
            tokenCount={hasAccess ? 1 : 0}
            requiredTokens={1}
          />

          <div className="space-y-4">
            <h3 className="text-heading text-text-primary">Access Key Price</h3>
            <BondingCurveChart data={mockBondingCurveData} currentPrice={mockCreator.accessPrice} />
          </div>

          {!hasAccess ? (
            <AccessKeyMintButton
              price={mockCreator.accessPrice}
              creatorHandle={mockCreator.handle}
              onMint={handleMintAccessKey}
              disabled={isLoading}
            />
          ) : (
            <div className="space-y-4">
              <ChatLink 
                roomName={`${mockCreator.handle}'s Community`}
                memberCount={42}
                onClick={() => openUrl("https://warpcast.com")}
              />
              
              <div className="flex gap-2">
                <SocialLinkButton 
                  variant="farcaster" 
                  href={`https://warpcast.com/${mockCreator.handle}`}
                />
                <SocialLinkButton 
                  variant="x" 
                  href={`https://x.com/${mockCreator.handle}`}
                />
              </div>
            </div>
          )}
        </main>

        <footer className="mt-8 pt-4 flex justify-center">
          <button
            className="text-text-secondary text-xs hover:text-text-primary transition-colors"
            onClick={() => openUrl("https://base.org/builders/minikit")}
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </AppShell>
  );
}
