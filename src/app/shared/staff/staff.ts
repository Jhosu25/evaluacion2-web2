import { Component, inject, signal } from '@angular/core';
import { Personaje } from '../../models/personaje';
import { FuturamaService } from '../../services/futurama-service';

@Component({
  selector: 'app-staff',
  templateUrl: './staff.html',
  styleUrl: './staff.css'
})
export class StaffComponent {

  private futuramaServicio = inject(FuturamaService);

  personajes = signal<Personaje[]>([]);

  ngOnInit() {
    this.futuramaServicio.getPersonajes().subscribe(datos => {
      this.personajes.set(datos.items);
    });
  }
}