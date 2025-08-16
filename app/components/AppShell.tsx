
"use client";

import { ReactNode } from "react";
import { useMiniKit, useAddFrame, useOpenUrl } from "@coinbase/onchainkit/minikit";
import { ConnectWallet, Wallet, WalletDropdown, WalletDropdownDisconnect } from "@coinbase/onchainkit/wallet";
import { Name, Identity, Address, Avatar, EthBalance } from "@coinbase/onchainkit/identity";
import { Plus, Check } from "lucide-react";
import { useEffect, useState, useCallback, useMemo } from "react";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const result = await addFrame();
    setFrameAdded(Boolean(result));
  }, [addFrame]);

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors duration-150 text-caption"
        >
          <Plus size={16} />
          Save Frame
        </button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center gap-2 text-accent animate-fade-in text-caption">
          <Check size={16} />
          Saved
        </div>
      );
    }

    return null;
  }, [context, frameAdded, handleAddFrame]);

  return (
    <div className="flex flex-col min-h-screen bg-bg text-text-primary">
      <div className="w-full max-w-4xl mx-auto px-lg py-md">
        <header className="flex justify-between items-center mb-lg h-12">
          <div className="flex items-center gap-md">
            <h1 className="text-heading text-accent font-bold">CreatorFlow</h1>
            <Wallet className="z-10">
              <ConnectWallet>
                <Name className="text-inherit" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-lg pt-md pb-md" hasCopyAddressOnClick>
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

        <main className="flex-1">
          {children}
        </main>

        <footer className="mt-xl pt-lg flex justify-center">
          <button
            onClick={() => openUrl("https://base.org/builders/minikit")}
            className="text-text-secondary hover:text-text-primary transition-colors duration-150 text-caption"
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </div>
  );
}
