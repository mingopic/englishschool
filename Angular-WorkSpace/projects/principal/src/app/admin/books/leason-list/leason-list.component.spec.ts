import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeasonListComponent } from './leason-list.component';

describe('LeasonListComponent', () => {
  let component: LeasonListComponent;
  let fixture: ComponentFixture<LeasonListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeasonListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeasonListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
