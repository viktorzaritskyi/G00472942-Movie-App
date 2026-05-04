import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieService } from '../services/movie.service';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: 'home.page.html'
})
export class HomePage implements OnInit {

  movies: any[] = [];
  searchText: string = '';
  title: string = 'Trending Movies';

  constructor(private movieService: MovieService) {}

  ngOnInit() {
    this.loadTrending();
  }


  loadTrending() {
  this.title = 'Trending Movies';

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
}