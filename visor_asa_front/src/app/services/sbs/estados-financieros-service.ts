import { Injectable } from '@angular/core';

import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class EstadosFinancierosService {
  private apiUrl = environment.apiUrl + '/estados-financieros';

  constructor(private http: HttpClient) {

  }

  getComparativo(tipo: 'SITUACION_FINANCIERA' | 'ESTADO_RESULTADOS' = 'SITUACION_FINANCIERA'): Observable<any> {
    let params = new HttpParams().set('tipo', tipo);
    return this.http.get<any>(`${this.apiUrl}/comparativo`, { params });
  }
}