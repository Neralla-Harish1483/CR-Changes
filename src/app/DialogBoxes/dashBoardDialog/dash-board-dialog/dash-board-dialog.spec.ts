import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashBoardDialog } from './dash-board-dialog';

describe('DashBoardDialog', () => {
  let component: DashBoardDialog;
  let fixture: ComponentFixture<DashBoardDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashBoardDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashBoardDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
