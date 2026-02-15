import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError, map } from 'rxjs';
import { CvData } from '../models/cv.model';

@Injectable({
  providedIn: 'root'
})
export class CvApiService {
  private readonly API_URL = 'http://localhost:8080/api/cv';

  constructor(private http: HttpClient) {}

  generatePdf(data: CvData): Observable<Blob> {
    return this.http.post(`${this.API_URL}/generate-pdf`, data, {
      responseType: 'blob'
    }).pipe(
      catchError(this.handleError)
    );
  }

  generateHtml(data: CvData): Observable<string> {
    return this.http.post(`${this.API_URL}/generate-html`, data, {
      responseType: 'text'
    }).pipe(
      catchError(this.handleError)
    );
  }

  // Centralized Error Handling
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Une erreur inconnue est survenue';
    
    if (error.status === 0) {
      errorMessage = 'Impossible de se connecter au serveur (vérifiez le backend).';
    } else if (error.error instanceof Blob) {
      // Logic to read Blob error would go here if needed, 
      // but usually we return a generic message for UI simplicity
      errorMessage = `Erreur serveur: ${error.statusText}`;
    } else if (typeof error.error === 'string') {
       errorMessage = error.error;
    }
    
    console.error('An error occurred:', error);
    return throwError(() => new Error(errorMessage));
  }
}