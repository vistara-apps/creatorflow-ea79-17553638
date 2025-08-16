
export interface Creator {
  userId: string;
  handle: string;
  bio: string;
  tokenAddress?: string;
  bondingCurveAddress?: string;
  avatar?: string;
  followers?: number;
  accessTokens?: AccessToken[];
  chatRooms?: ChatRoom[];
}

export interface AccessToken {
  tokenId: string;
  ownerAddress: string;
  creatorId: string;
  mintTimestamp: number;
  price: string;
}

export interface ChatRoom {
  roomId: string;
  creatorId: string;
  name: string;
  description: string;
  tokenGatingRequired: boolean;
  tokenAddress?: string;
  memberCount?: number;
}

export interface User {
  farcasterId: string;
  ethAddress?: string;
  ownedTokens: string[];
  participatedInFlows: string[];
}

export interface BondingCurveData {
  price: number;
  supply: number;
  marketCap: number;
  change24h: number;
}
