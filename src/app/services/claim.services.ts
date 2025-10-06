import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Claim } from '../models/claim.model';

@Injectable({
  providedIn: 'root'
})
export class ClaimService {
  private apiUrl = 'http://localhost:8080/claims';

  constructor(private http: HttpClient) {}

  getClaims():Observable<Claim[]> {
      return this.http.get<Claim[]>(this.apiUrl);
  }
  getFilteredClaims(filters: any): Observable<Claim[]> {
    let params = new HttpParams();
    for (const key in filters) {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params = params.set(key, filters[key]);
      }
    }
    return this.http.get<Claim[]>('http://localhost:8080/claims/search', { params });
  }



  
  
}