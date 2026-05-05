import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieService } from '../services/movie.service';
import { Router } from '@angular/router';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: 'home.page.html'
})
export class HomePage implements OnInit {

  movies: any[] = [];
  searchText: string = '';
  title: string = 'Today’s Trending Movies';

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadTrending();
  }


  loadTrending() {
  this.title = 'Today’s Trending Movies';

  this.movieService.getTrendingMovies().subscribe((res: any) => {
    this.movies = res.results;
    });
  }

  search() {
    if (this.searchText.trim() === '') {
      this.loadTrending();
      return;
    }
  
    this.title = `Results for "${this.searchText}"`;
  
    this.movieService.searchMovies(this.searchText).subscribe((res: any) => {
      this.movies = res.results;
    });
}

  openMovieDetails(movie: any) {
    this.router.navigate(['/movie-details', movie.id], {
      state: { movie: movie }
    });
}

}