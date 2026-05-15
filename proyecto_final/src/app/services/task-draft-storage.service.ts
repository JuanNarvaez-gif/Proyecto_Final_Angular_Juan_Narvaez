import { inject, Injectable } from '@angular/core';
import { LocalStorageService } from '../core/storage/local-storage.service';


// ini jjnf
export interface TaskDraft {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
}
// fin jjnf

const TASK_DRAFT_KEY = 'academic-task-draft';

@Injectable({ providedIn: 'root' })
export class TaskDraftStorageService {
  /*
   * Objetivo del servicio:
   * Persistir un borrador pequeno para practicar localStorage.
   *
   * Que debe completar el estudiante:
   * Guardar mas campos del formulario, por ejemplo priority o due_date.
   */
  private readonly storage = inject(LocalStorageService);

  // ini jjnf
  loadDraft(): TaskDraft {
    return this.storage.getItem<TaskDraft>(TASK_DRAFT_KEY, {
      title: '',
      description: '',
      priority: 'medium',
    });
  }
  // fin jjnf

  saveDraft(draft: TaskDraft): void {
    this.storage.setItem(TASK_DRAFT_KEY, draft);
  }

  clearDraft(): void {
    this.storage.removeItem(TASK_DRAFT_KEY);
  }
}
