import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../services/movie.service';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: 'movie-details.page.html'
})
export class MovieDetailsPage implements OnInit {

  movie: any;
  cast: any[] = [];
  crew: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.loadDetails(+id);
    }
  }

  loadDetails(id: number) {
    this.movieService.getMovieDetails(id).subscribe(res => {
      this.movie = res;
    });

    this.movieService.getMovieCredits(id).subscribe(res => {
      this.cast = res.cast.slice(0, 5);   // first 5 actors
      this.crew = res.crew.slice(0, 5);   // first 5 crew
    });
  }

  addToFavourites() {
    let favourites = JSON.parse(localStorage.getItem('favourites') || '[]');
  
    favourites.push(this.movie);
  
    localStorage.setItem('favourites', JSON.stringify(favourites));
  
    alert('Added to favourites!');
  }
  
}