import { Component, inject, signal } from '@angular/core';
import { LocalStorageService } from '../../core/storage/local-storage.service';

const STUDENT_NAME_KEY = 'academic-student-name';
// ini jjnf
const TASK_FILTER_KEY = 'academic-task-filter';

interface TaskFilter {
  status: 'pending' | 'in_progress' | 'done';
  priority: 'low' | 'medium' | 'high';
}
// fin jjnf

@Component({
  selector: 'app-local-storage-page',
  templateUrl: './local-storage.page.html',
})
export class LocalStoragePage {
  /*
   * Objetivo del ejercicio:
   * Persistir informacion simple en localStorage.
   *
   * Que debe completar el estudiante:
   * Actividad 1, nivel basico:
   * - Guardar y recuperar el nombre del estudiante.
   *
   * Actividad 2, nivel intermedio:
   * - Implementar un metodo para guardar filtros de busqueda de tasks.
   *
   * Actividad 3, nivel reto:
   * - Usar esos filtros para inicializar una pantalla de listado.
   *
   * Pista:
   * localStorage guarda strings; por eso el servicio usa JSON.stringify.
   *
   * Criterio de aceptacion:
   * - Al recargar el navegador, el dato guardado debe seguir visible.
   * - Debe existir un boton para limpiar lo guardado.
   */
  private readonly storage = inject(LocalStorageService);

  readonly studentName = signal(this.storage.getItem<string>(STUDENT_NAME_KEY, ''));
  // ini jjnf
  readonly pendingFilter = signal<TaskFilter | null>(
    this.storage.getItem<TaskFilter | null>(TASK_FILTER_KEY, null),
  );
  // fin jjnf

  updateStudentName(value: string): void {
    this.studentName.set(value);
  }

  saveName(): void {
    this.storage.setItem(STUDENT_NAME_KEY, this.studentName());
  }

  clearName(): void {
    this.storage.removeItem(STUDENT_NAME_KEY);
    this.studentName.set('');
  }

  // ini jjnf
  savePendingFilter(): void {
    const filter: TaskFilter = {
      status: 'pending',
      priority: 'high',
    };

    this.storage.setItem(TASK_FILTER_KEY, filter);
    this.pendingFilter.set(filter);
  }
  // fin jjnf
}
