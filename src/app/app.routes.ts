import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { MovieDetailsPage } from './movie-details/movie-details.page';
import { FavouritesPage } from './favourites/favourites.page';
import { PersonDetailsPage } from './person-details/person-details.page';

export const routes: Routes = [
  {
    path: 'movie-details/:id', 
    component: MovieDetailsPage
  },


  {
    path: 'favourites',
    component: FavouritesPage
  },

  
  {
    path: '',
    component: HomePage,
    pathMatch: 'full'
  },

  {
    path: 'person-details/:id',
    component: PersonDetailsPage
  },
];