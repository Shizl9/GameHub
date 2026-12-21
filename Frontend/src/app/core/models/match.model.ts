export interface Match {
  matchId: number;
  matchName: string;
  status: string;
  createdAt: string;
}

export interface CreateMatchRequest {
  matchName: string;
}
