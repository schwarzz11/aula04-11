import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PacienteCrud } from './paciente-crud';

describe('PacienteCrud', () => {
  let component: PacienteCrud;
  let fixture: ComponentFixture<PacienteCrud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PacienteCrud]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PacienteCrud);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
