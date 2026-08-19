import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../api.config';
import { Medicine } from '../../models/medicine';

@Injectable({
  providedIn: 'root'
})
export class MedicineService {
  private apiUrl = `${API_BASE_URL}/medicines`;

  constructor(private http: HttpClient) { }

  getMedicines(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  createMedicine(medicine: Medicine): Observable<any> {
    return this.http.post(this.apiUrl, medicine);
  }

  deleteMedicine(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}