export interface Score {
  scoreId: number;
  playerId: number;
  matchId: number;
  points: number;
  createdAt: string;
}

export interface CreateScoreRequest {
  playerId: number;
  matchId: number;
  points: number;
}
