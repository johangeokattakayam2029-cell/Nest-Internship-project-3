import { ComponentFixture, TestBed } from '@angular/core/testing';
import { S5 } from './s5';

describe('S5', () => {
  let component: S5;
  let fixture: ComponentFixture<S5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [S5],
    }).compileComponents();

    fixture = TestBed.createComponent(S5);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
