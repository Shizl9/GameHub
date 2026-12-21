export interface Player {
  playerId: number;
  username: string;
  createdAt: string;
  isActive: boolean;
}

export interface CreatePlayerRequest {
  username: string;
}
