import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../services/movie.service';
import { Router } from '@angular/router';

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
  isFavourite: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService,
    private router: Router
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
      this.cast = res.cast.slice(0, 5);   
      this.crew = res.crew.slice(0, 5);  
      
    let favourites = JSON.parse(localStorage.getItem('favourites') || '[]');
      this.isFavourite = favourites.some((m: any) => m.id === id);
    });
  }

  toggleFavourite() {
    if (!this.movie || !this.movie.id) {
      return;
    }
  
    let favourites = JSON.parse(localStorage.getItem('favourites') || '[]');
  
    if (this.isFavourite) {
      favourites = favourites.filter((m: any) => m.id !== this.movie.id);
      this.isFavourite = false;
    } else {
      if (!favourites.find((m: any) => m.id === this.movie.id)) {
        favourites.push(this.movie);
      }
      this.isFavourite = true;
    }
  
    localStorage.setItem('favourites', JSON.stringify(favourites));
  }

  openPerson(person: any) {
    this.router.navigate(['/person-details', person.id]);
  }
  
}