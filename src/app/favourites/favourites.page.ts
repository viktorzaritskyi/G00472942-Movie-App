import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-favourites',
  standalone: true,
  imports: [CommonModule],
  templateUrl: 'favourites.page.html'
})
export class FavouritesPage implements OnInit {

  favourites: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadFavourites();
  }

  loadFavourites() {
    this.favourites = JSON.parse(localStorage.getItem('favourites') || '[]');
  }

  openMovieDetails(movie: any) {
    this.router.navigate(['/movie-details', movie.id]);
  }
}