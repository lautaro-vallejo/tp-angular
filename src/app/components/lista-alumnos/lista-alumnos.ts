import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlumnoService } from '../../services/alumno.service'; 
import { Alumno } from '../../models/alumno.model'; 

@Component({
  selector: 'app-lista-alumnos', 
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lista-alumnos.html', 
  styleUrls: ['./lista-alumnos.css'] 
})
export class ListaAlumnosComponent implements OnInit {
  alumnos: Alumno[] = [];
  
  nuevoAlumno: Alumno = {
    Nombre: '',
    Apellido: '',
    Curso: ''
  };

  alumnoEditando: Alumno | null = null;
  mostrarModal: boolean = false;

  constructor(private alumnosService: AlumnoService) { } 

  ngOnInit(): void {
    this.cargarAlumnos();
  }

  cargarAlumnos(): void {
    this.alumnosService.getAlumnos().subscribe({
      next: (data) => {
        this.alumnos = data;
      },
      error: (error) => {
        console.error('Error al cargar alumnos:', error);
      }
    });
  }

  agregarAlumno(): void {
    if (this.validarAlumno(this.nuevoAlumno)) {
      this.alumnosService.addAlumno(this.nuevoAlumno).subscribe({
        next: (alumno) => {
          this.alumnos.push(alumno);
          this.limpiarFormulario();
        },
        error: (error) => {
          console.error('Error al agregar alumno:', error);
        }
      });
    }
  }

  verAlumno(alumno: Alumno): void {
    this.alumnoEditando = { ...alumno };
    this.mostrarModal = true;
  }

  actualizarAlumno(): void {
    if (this.alumnoEditando && this.validarAlumno(this.alumnoEditando)) {
      this.alumnosService.updateAlumno(this.alumnoEditando.id!, this.alumnoEditando).subscribe({
        next: (alumnoActualizado) => {
          const index = this.alumnos.findIndex(a => a.id === alumnoActualizado.id);
          if (index !== -1) {
            this.alumnos[index] = alumnoActualizado;
          }
          this.cerrarModal();
        },
        error: (error) => {
          console.error('Error al actualizar alumno:', error);
        }
      });
    }
  }

  eliminarAlumno(alumno: Alumno): void {
    if (confirm(`¿Estás seguro de eliminar a ${alumno.Nombre} ${alumno.Apellido}?`)) {
      this.alumnosService.deleteAlumno(alumno.id!).subscribe({
        next: () => {
          this.alumnos = this.alumnos.filter(a => a.id !== alumno.id);
        },
        error: (error) => {
          console.error('Error al eliminar alumno:', error);
        }
      });
    }
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.alumnoEditando = null;
  }

  limpiarFormulario(): void {
    this.nuevoAlumno = {
      Nombre: '',
      Apellido: '',
      Curso: ''
    };
  }

  validarAlumno(alumno: Alumno): boolean {
    return alumno.Nombre.trim() !== '' &&
           alumno.Apellido.trim() !== '' &&
           alumno.Curso.trim() !== '';
  }
}