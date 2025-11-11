import { TestBed } from '@angular/core/testing';

import { TaskFormToggleService } from './task-form-toggle-service';

describe('TaskFormToggleService', () => {
  let service: TaskFormToggleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskFormToggleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
