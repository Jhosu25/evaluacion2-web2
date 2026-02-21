import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponseFuturama } from '../models/personaje';

@Injectable({
  providedIn: 'root',
})
export class FuturamaService {

  private http = inject(HttpClient);
  private API = 'https://futuramaapi.com/api/characters';

  getPersonajes(): Observable<ApiResponseFuturama> {
    return this.http.get<ApiResponseFuturama>(this.API);
  }
}