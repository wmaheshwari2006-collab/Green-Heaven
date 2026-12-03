import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArtificialPlants } from './artificial-plants';

describe('ArtificialPlants', () => {
  let component: ArtificialPlants;
  let fixture: ComponentFixture<ArtificialPlants>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtificialPlants],
    }).compileComponents();

    fixture = TestBed.createComponent(ArtificialPlants);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
