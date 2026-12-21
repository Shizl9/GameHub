import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { LeaderboardEntry } from '../models/leaderboard.model';
import { CreateScoreRequest, Score } from '../models/score.model';

@Injectable({
  providedIn: 'root',
})
export class ScoreService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/Scores';

  getScores(): Observable<Score[]> {
    return this.http.get<Score[]>(this.baseUrl);
  }

  getScoreById(id: number): Observable<Score> {
    return this.http.get<Score>(`${this.baseUrl}/${id}`);
  }

  createScore(request: CreateScoreRequest): Observable<Score> {
    return this.http.post<Score>(this.baseUrl, request);
  }

  getLeaderboard(): Observable<LeaderboardEntry[]> {
    return this.http.get<LeaderboardEntry[]>(`${this.baseUrl}/leaderboard`);
  }
}
