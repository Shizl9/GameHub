import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { LeaderboardComponent } from './pages/leaderboard/leaderboard';
import { MatchesComponent } from './pages/matches/matches';
import { PlayersComponent } from './pages/players/players';
import { ScoresComponent } from './pages/scores/scores';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    title: 'Dashboard — GameHub',
  },
  {
    path: 'players',
    component: PlayersComponent,
    title: 'Players — GameHub',
  },
  {
    path: 'matches',
    component: MatchesComponent,
    title: 'Matches — GameHub',
  },
  {
    path: 'scores',
    component: ScoresComponent,
    title: 'Scores — GameHub',
  },
  {
    path: 'leaderboard',
    component: LeaderboardComponent,
    title: 'Leaderboard — GameHub',
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
