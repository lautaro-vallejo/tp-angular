import { Component } from '@angular/core';
import { ListaAlumnosComponent } from './components/lista-alumnos/lista-alumnos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaAlumnosComponent], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'tp-alumnos-angular';
}