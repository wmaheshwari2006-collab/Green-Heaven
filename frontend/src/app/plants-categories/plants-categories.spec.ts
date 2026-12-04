import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlantsCategories } from './plants-categories';

describe('PlantsCategories', () => {
  let component: PlantsCategories;
  let fixture: ComponentFixture<PlantsCategories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlantsCategories],
    }).compileComponents();

    fixture = TestBed.createComponent(PlantsCategories);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
