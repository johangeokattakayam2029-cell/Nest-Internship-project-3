import { ComponentFixture, TestBed } from '@angular/core/testing';
import { S7 } from './s7';

describe('S7', () => {
  let component: S7;
  let fixture: ComponentFixture<S7>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [S7],
    }).compileComponents();

    fixture = TestBed.createComponent(S7);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
