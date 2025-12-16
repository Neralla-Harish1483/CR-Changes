import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MeetDialog } from './meet-dialog';

describe('MeetDialog', () => {
  let component: MeetDialog;
  let fixture: ComponentFixture<MeetDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeetDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MeetDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
