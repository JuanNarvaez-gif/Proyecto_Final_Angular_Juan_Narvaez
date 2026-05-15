import { AsyncPipe, JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { catchError, Observable, of, tap } from 'rxjs';
import { AcademicApiService } from '../../services/academic-api.service';
import { CategoryView } from '../../models/category.model';
import { CreateTaskPayload, TaskView } from '../../models/task.model';
import { ProductView } from '../../models/product.model';

@Component({
  selector: 'app-http-services-page',
  imports: [AsyncPipe, JsonPipe],
  templateUrl: './http-services.page.html',
})
export class HttpServicesPage {
  /*
   * Objetivo del ejercicio:
   * Consumir el backend real con HttpClient y Observables.
   *
   * Que debe completar el estudiante:
   * Actividad 1, nivel basico:
   * - Identificar que variables terminan con $ porque son Observables.
   *
   * Actividad 2, nivel intermedio:
   * - Agregar manejo visual de error con catchError.
   *
   * Actividad 3, nivel intermedio:
   * - Completar los mappers para que no se muestren textos "TODO".
   *
   * Actividad 4, nivel reto:
   * - Crear un boton que haga POST de una tarea.
   *
   * Criterio de aceptacion:
   * - No suscribirse manualmente si async pipe es suficiente.
   * - Usar subscribe solo para acciones imperativas como POST.
   * - Mostrar al usuario si el backend no esta disponible.
   */
  private readonly academicApi = inject(AcademicApiService);

  readonly errorMessage = signal<string | null>(null);

  readonly categories$: Observable<CategoryView[]> = this.academicApi.getCategories().pipe(
    tap(() => this.errorMessage.set(null)),
    catchError((error) => {
      console.error('Error cargando categories', error);
      this.errorMessage.set('No se pudieron cargar las categorias.');
      return of([]);
    }),
  );

  readonly products$: Observable<ProductView[]> = this.academicApi.getProducts().pipe(
    tap(() => this.errorMessage.set(null)),
    catchError((error) => {
      console.error('Error cargando products', error);
      this.errorMessage.set('No se pudieron cargar los productos.');
      return of([]);
    }),
  );

  readonly tasks$: Observable<TaskView[]> = this.academicApi.getTasks().pipe(
    tap(() => this.errorMessage.set(null)),
    catchError((error) => {
      console.error('Error cargando tasks', error);
      this.errorMessage.set('No se pudieron cargar las tareas.');
      return of([]);
    }),
  );

  readonly exampleJson = {
    endpoint: '/api/tasks',
    method: 'GET',
    topic: 'json',
  };

  createExampleTask(): void {
    const payload: CreateTaskPayload = {
      title: 'Tarea desde Servicios HTTP',
      description: 'Creada desde la pagina de Servicios HTTP',
      status: 'pending',
      priority: 'medium',
      student_id: null,
      due_date: null,
    };

    this.academicApi.createTask(payload).subscribe({
      next: (task) => {
        alert(`Tarea creada: ${task.title}`);
      },
      error: (error) => {
        console.error('Error creando tarea', error);
        alert('No se pudo crear la tarea.');
      },
    });
  }
}
