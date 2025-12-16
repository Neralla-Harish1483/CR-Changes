import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Apiservice } from '../../../services/apiservice';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule, MAT_DATE_LOCALE } from '@angular/material/core';
import { provideNativeDateAdapter } from '@angular/material/core'; // if we aren't Adding this then data picker wont come , 

@Component({
  selector: 'app-meet-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    FormsModule,
    CommonModule,
    MatRadioModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  providers: [
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' },
    provideNativeDateAdapter() // here also we have to call it, 
    
  ],
  templateUrl: './meet-dialog.html',
  styleUrls: ['./meet-dialog.css']  
})
export class MeetDialog {
  meetingChoice = '';
  meetingLink = 'https://meet.google.com/qsj-xwsn-tdz';
  meetingStarted = false;
  meetingDate: any;
  meetingTime: any;
  meetingArrange = '';

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { crId: number },
    private dialogRef: MatDialogRef<MeetDialog>,
    private apiSerivce: Apiservice
  ) {
    this.meetingStarted =
      localStorage.getItem('meeting_' + this.data.crId) === 'true';
  }

  startMeeting() {
    const meeting = {
      meeting: this.meetingLink,
      startTime: new Date().toISOString(),
      crId: this.data.crId
    };
    localStorage.setItem('meeting_' + this.data.crId, 'true');
    this.apiSerivce.saveMeeting(meeting).subscribe({
      next: (res) => {
        console.log('Meeting details saved to DB', res);
        this.meetingStarted = true;
        this.dialogRef.close();
      },
      error: (err) => {
        console.error('Error saving meeting: ', err);
      }
    });
  }

  endMeeting() {
    localStorage.removeItem('meeting_' + this.data.crId);
    this.apiSerivce.updateMeeting(this.data.crId).subscribe({
      next: (res) => {
        console.log('Meeting details are updated : ', res);
        this.meetingStarted = false;
        this.dialogRef.close();
      }
    });
  }

  arrangeMeeting() {
    window.open(
      'https://calendar.google.com/calendar/u/0/r/eventedit?vcon=meet&dates=now&hl=en-GB'
    );
  }
}
