import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Catalogues } from './catalogues';

describe('Catalogues', () => {
  let component: Catalogues;
  let fixture: ComponentFixture<Catalogues>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catalogues],
    }).compileComponents();

    fixture = TestBed.createComponent(Catalogues);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
