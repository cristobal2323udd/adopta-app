import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonSegment, IonSegmentButton, IonLabel,
  IonGrid, IonRow, IonCol,
  IonFab, IonFabButton, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';
import { PerrosService, Perro } from '../../services/perros.service';
import { TarjetaPerroComponent } from '../../components/tarjeta-perro/tarjeta-perro.component';

@Component({
  selector: 'app-galeria',
  templateUrl: 'galeria.page.html',
  styleUrls: ['galeria.page.scss'],
  standalone: true,
  imports: [
    FormsModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonSegment, IonSegmentButton, IonLabel,
    IonGrid, IonRow, IonCol,
    IonFab, IonFabButton, IonIcon,
    TarjetaPerroComponent,
  ],
})
export class GaleriaPage {
  private servicio = inject(PerrosService);
  filtro: 'todos' | 'disponibles' | 'adoptados' = 'todos';

  constructor() {
    addIcons({ add });
  }

  get perros(): Perro[] {
    const todas = this.servicio.todas();
    if (this.filtro === 'disponibles') return todas.filter((p) => !p.adoptado);
    if (this.filtro === 'adoptados') return todas.filter((p) => p.adoptado);
    return todas;
  }

  get totalTodos(): number {
    return this.servicio.todas().length;
  }

  get totalDisponibles(): number {
    return this.servicio.todas().filter((p) => !p.adoptado).length;
  }

  get totalAdoptados(): number {
    return this.servicio.todas().filter((p) => p.adoptado).length;
  }
}
