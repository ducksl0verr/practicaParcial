import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrdenFormulario } from './orden-formulario';

describe('OrdenFormulario', () => {
  let component: OrdenFormulario;
  let fixture: ComponentFixture<OrdenFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdenFormulario],
    }).compileComponents();

    fixture = TestBed.createComponent(OrdenFormulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
