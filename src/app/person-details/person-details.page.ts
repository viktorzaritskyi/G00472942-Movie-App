import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../services/movie.service';

@Component({
  selector: 'app-person-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: 'person-details.page.html'
})
export class PersonDetailsPage implements OnInit {

  person: any;
  movies: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.loadPersonDetails(+id);
    }
  }

  loadPersonDetails(id: number) {
    this.movieService.getPersonDetails(id).subscribe((res: any) => {
      this.person = res;
    });

    this.movieService.getPersonMovieCredits(id).subscribe((res: any) => {
      this.movies = res.cast.slice(0, 10);
    });
  }

  openMovie(movie: any) {
    this.router.navigate(['/movie-details', movie.id]);
  }
}