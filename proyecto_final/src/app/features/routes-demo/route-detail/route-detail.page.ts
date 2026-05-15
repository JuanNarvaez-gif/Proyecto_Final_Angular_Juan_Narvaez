import { AsyncPipe, NgIf } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, of } from 'rxjs';
import { AcademicApiService } from '../../../services/academic-api.service';
import { TaskView } from '../../../models/task.model';

@Component({
  selector: 'app-route-detail-page',
  imports: [NgIf, AsyncPipe, RouterLink],
  templateUrl: './route-detail.page.html',
})
export class RouteDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly academicApi = inject(AcademicApiService);

  readonly routeId = computed(() => this.route.snapshot.paramMap.get('id') ?? 'sin-id');

  // ini jjnf
  readonly taskId = Number(this.route.snapshot.paramMap.get('id'));
  readonly taskIdIsValid = Number.isInteger(this.taskId) && this.taskId > 0;

  readonly task$ =
    this.taskIdIsValid
      ? this.academicApi.getTaskById(this.taskId).pipe(catchError(() => of(null)))
      : of(null);
  // fin jjnf
}
