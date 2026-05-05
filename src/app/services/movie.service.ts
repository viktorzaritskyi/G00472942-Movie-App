import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MovieService {

  private apiKey = '9be82c71d81fd1f9d9d641409904b2bf';
  private baseUrl = 'https://api.themoviedb.org/3';
  private imageBaseUrl = 'https://image.tmdb.org/t/p/w200';

  constructor(private http: HttpClient) {}

  getTrendingMovies() {
    return this.http.get<any>(
      `${this.baseUrl}/trending/movie/day?api_key=${this.apiKey}`
    );
  }

  searchMovies(searchText: string) {
    return this.http.get<any>(
      `${this.baseUrl}/search/movie?api_key=${this.apiKey}&query=${searchText}`
    );
  }

  getImageUrl(path: string): string {
    return path ? `${this.imageBaseUrl}${path}` : '';
  }

  getMovieDetails(id: number) {
    return this.http.get<any>(
      `${this.baseUrl}/movie/${id}?api_key=${this.apiKey}`
    );
  }
  
  getMovieCredits(id: number) {
    return this.http.get<any>(
      `${this.baseUrl}/movie/${id}/credits?api_key=${this.apiKey}`
    );
  }

  getPersonDetails(personId: number) {
    return this.http.get<any>(
      `${this.baseUrl}/person/${personId}?api_key=${this.apiKey}`
    );
  }
  
  getPersonMovieCredits(personId: number) {
    return this.http.get<any>(
      `${this.baseUrl}/person/${personId}/movie_credits?api_key=${this.apiKey}`
    );
  }
}
