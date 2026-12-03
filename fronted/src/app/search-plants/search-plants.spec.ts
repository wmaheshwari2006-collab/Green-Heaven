import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchPlants } from './search-plants';

describe('SearchPlants', () => {
  let component: SearchPlants;
  let fixture: ComponentFixture<SearchPlants>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchPlants],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchPlants);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
