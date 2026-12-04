import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlantService {

  private apiUrl = 'http://localhost:5000/api/plants';

  constructor(private http: HttpClient) { }

  // Get All Plants
  getPlants(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Add Plant
  addPlant(plant: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, plant);
  }

  // Update Plant
  updatePlant(id: string, plant: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, plant);
  }

  // Delete Plant
  deletePlant(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}