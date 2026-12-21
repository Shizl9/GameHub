import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateMatchRequest, Match } from '../models/match.model';

@Injectable({
  providedIn: 'root',
})
export class MatchService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/Matches';

  getMatches(): Observable<Match[]> {
    return this.http.get<Match[]>(this.baseUrl);
  }

  getMatchById(id: number): Observable<Match> {
    return this.http.get<Match>(`${this.baseUrl}/${id}`);
  }

  createMatch(request: CreateMatchRequest): Observable<Match> {
    return this.http.post<Match>(this.baseUrl, request);
  }
}
