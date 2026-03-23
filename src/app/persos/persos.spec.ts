import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Persos } from './persos';

describe('Persos', () => {
  let component: Persos;
  let fixture: ComponentFixture<Persos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Persos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Persos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
