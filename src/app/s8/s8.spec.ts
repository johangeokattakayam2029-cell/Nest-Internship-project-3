import { ComponentFixture, TestBed } from '@angular/core/testing';
import { S8 } from './s8';

describe('S8', () => {
  let component: S8;
  let fixture: ComponentFixture<S8>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [S8],
    }).compileComponents();

    fixture = TestBed.createComponent(S8);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
