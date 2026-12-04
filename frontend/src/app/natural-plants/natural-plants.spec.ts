import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NaturalPlants } from './natural-plants';

describe('NaturalPlants', () => {
  let component: NaturalPlants;
  let fixture: ComponentFixture<NaturalPlants>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NaturalPlants],
    }).compileComponents();

    fixture = TestBed.createComponent(NaturalPlants);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
