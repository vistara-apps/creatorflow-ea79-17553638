
import { Creator, BondingCurveData } from "../types";

export const mockCreators: Creator[] = [
  {
    userId: "1",
    handle: "cryptoartist",
    bio: "Digital artist creating NFT masterpieces and building community around creative expression.",
    tokenAddress: "0x1234...5678",
    bondingCurveAddress: "0xabcd...ef01",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop&crop=face",
    followers: 12500,
    accessTokens: [],
    chatRooms: [
      {
        roomId: "room-1",
        creatorId: "1",
        name: "VIP Art Collectors",
        description: "Exclusive discussions about upcoming drops and market insights",
        tokenGatingRequired: true,
        tokenAddress: "0x1234...5678",
        memberCount: 247
      },
      {
        roomId: "room-2",
        creatorId: "1",
        name: "Creative Process",
        description: "Behind-the-scenes look at my artistic journey",
        tokenGatingRequired: true,
        tokenAddress: "0x1234...5678",
        memberCount: 89
      }
    ]
  },
  {
    userId: "2",
    handle: "defibuilder",
    bio: "Building the future of DeFi, one protocol at a time. Join my inner circle for alpha.",
    tokenAddress: "0x9876...5432",
    bondingCurveAddress: "0xfedc...ba98",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    followers: 8300,
    accessTokens: [],
    chatRooms: [
      {
        roomId: "room-3",
        creatorId: "2",
        name: "DeFi Alpha Group",
        description: "Early access to protocol updates and yield strategies",
        tokenGatingRequired: true,
        tokenAddress: "0x9876...5432",
        memberCount: 156
      }
    ]
  },
  {
    userId: "3",
    handle: "musicnft",
    bio: "Electronic music producer exploring Web3 and NFT drops. Exclusive tracks for token holders.",
    tokenAddress: "0x5555...1111",
    bondingCurveAddress: "0x2222...7777",
    avatar: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop&crop=face",
    followers: 15800,
    accessTokens: [],
    chatRooms: [
      {
        roomId: "room-4",
        creatorId: "3",
        name: "Beats & Drops",
        description: "Exclusive music releases and collaboration opportunities",
        tokenGatingRequired: true,
        tokenAddress: "0x5555...1111",
        memberCount: 312
      }
    ]
  }
];

export const mockBondingCurveData: Record<string, BondingCurveData> = {
  "1": {
    price: 0.045,
    supply: 1250,
    marketCap: 56.25,
    change24h: 12.5
  },
  "2": {
    price: 0.078,
    supply: 890,
    marketCap: 69.42,
    change24h: -3.2
  },
  "3": {
    price: 0.032,
    supply: 1890,
    marketCap: 60.48,
    change24h: 8.7
  }
};
