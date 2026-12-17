import { ComponentFixture, TestBed } from '@angular/core/testing';
import { S6 } from './s6';

describe('S6', () => {
  let component: S6;
  let fixture: ComponentFixture<S6>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [S6],
    }).compileComponents();

    fixture = TestBed.createComponent(S6);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
