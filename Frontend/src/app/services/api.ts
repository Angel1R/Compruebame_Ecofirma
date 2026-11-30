
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ContactoPayload {
  nombre: string;
  correo: string;
  telefono: string;
  mensaje: string;
}

export interface ContactoResponse {
  mensaje: string;
  id: string;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'https://compruebame-ecofirma.vercel.app/api';

  enviarContacto(
    datos: ContactoPayload
  ): Observable<ContactoResponse> {
    return this.http.post<ContactoResponse>(
      `${this.apiUrl}/contacto`,
      datos
    );
  }
}
