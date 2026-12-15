import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { EstadosFinancierosService } from '../../../services/sbs/estados-financieros-service';
@Component({
  selector: 'app-estados-financieros',

  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estados-financieros.html',
  styleUrl: './estados-financieros.css',
})
export class EstadosFinancieros implements OnInit {
  comparativo: any[] = [];
  cargando = false;
  private searchSubject = new Subject<string>();
  tipoSeleccionado: 'SITUACION_FINANCIERA' | 'ESTADO_RESULTADOS' = 'SITUACION_FINANCIERA';
  constructor(
    private estadosFinancierosService: EstadosFinancierosService,
    private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.cargarTabla('SITUACION_FINANCIERA');
  }

  cargarTabla(tipo: 'SITUACION_FINANCIERA' | 'ESTADO_RESULTADOS') {
    this.cargando = true;
    this.tipoSeleccionado = tipo;
    this.estadosFinancierosService.getComparativo(this.tipoSeleccionado)
      .subscribe({
        next: (res) => {
          this.comparativo = res || [];
          this.cargando = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error al obtener los datos:', err);
          this.cargando = false;
        }
      });
  }
}
