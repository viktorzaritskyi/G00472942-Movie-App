import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { MovieDetailsPage } from './movie-details/movie-details.page';

export const routes: Routes = [
  {
    path: 'movie-details/:id',
    component: MovieDetailsPage
  },
  {
    path: '',
    component: HomePage,
    pathMatch: 'full'
  }
];