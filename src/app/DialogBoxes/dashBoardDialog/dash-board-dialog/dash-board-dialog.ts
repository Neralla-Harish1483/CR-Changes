import { Component, Inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { Apiservice } from '../../../services/apiservice';
import { MatFormField, MatLabel } from "@angular/material/form-field";
import { SnackBar } from '../../../snack-bar/snack-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CrData } from '../../../models/crData';
import { Changes } from '../../../models/classes/changes';



@Component({
  selector: 'app-dash-board-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, MatButtonModule, MatSnackBarModule, MatDatepickerModule,
    MatNativeDateModule, MatInputModule, MatFormFieldModule, ReactiveFormsModule],
  templateUrl: './dash-board-dialog.html',
  styleUrls: ['./dash-board-dialog.css'],
})

export class DashBoardDialog {

  roleId!: number
  projects = signal<any>('');
  changes = signal<any>('')

  description = '';
  submittedBy = '';
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null; // for image preview

 crForm = new FormGroup({
    project: new FormControl('', { nonNullable: true }),
    subject: new FormControl('', { nonNullable: true }),
    description: new FormControl('', { nonNullable: true }),
    preparedBy: new FormControl('', { nonNullable: true }),
    fromDate: new FormControl<Date | null>(null),
    toDate: new FormControl<Date | null>(null),
  });

  changesForm = new FormGroup({
    subject : new FormControl('',{nonNullable:true}),
    crSubject : new FormControl('',{nonNullable:true}),
    description : new FormControl('',{nonNullable:true}),
    filePath : new FormControl('',{nonNullable:true}),
    subBy: new FormControl('',{nonNullable:true})
  })

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<DashBoardDialog>,
    private apiService : Apiservice,
    private snackBar : MatSnackBar
  ) {}

   ngOnInit(): void {
    const storeRoleId = sessionStorage.getItem('roleId')
    this.roleId = storeRoleId ? Number(storeRoleId) : 0

    if(this.data){
      this.changesForm.patchValue({
        subject:this.data.subject,
        crSubject:this.data.crSubject
      })
    }

    console.log('RoleId in the Dialog box is : ',this.roleId);

    this.getAllProjects()

    
  }

  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) { // only images
      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.previewUrl = reader.result; // set preview URL
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select a valid image file');
    }
  }

save() {

  const changes: Changes = {
    subject: this.changesForm.value.subject ?? '',
    crSubject: this.changesForm.value.crSubject ?? '',
    description: this.changesForm.value.description ?? '',
    submittedBy: this.changesForm.value.subBy ?? '',
    filePath: this.selectedFile ? this.selectedFile.name : '',
    submittingTime: new Date()
  };
  console.log('changes did ',changes);
  

  this.dialogRef.close(changes);
}


  getAllProjects() {
    this.apiService.getAllProjects().subscribe({
      next: (res) => {
        console.log('Projects API response:', res);
        this.projects.set(res);
        // setTimeout(() => {
        //   this.projects.set(res.map(p => p.project_name));
        // }, 100);
        
        console.log(this.projects);
      },
      error: (err) => {
        console.error('Error fetching projects:', err);
      }
    });
  }

  onFileChange(event: any) {
  this.selectedFile = event.target.files[0];
  }

 createCr() {

  if (
    !this.crForm.value.project ||
    !this.crForm.value.subject ||
    !this.crForm.value.description ||
    !this.crForm.value.preparedBy
  ) {
    this.snackBar.open('Please Fill all Required Fields', 'OK', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom'
    });
    return;
  }

  const formData = new FormData();

  formData.append('project', this.crForm.value.project);
  formData.append('subject', this.crForm.value.subject);
  formData.append('description', this.crForm.value.description);
  formData.append('preparedBy', this.crForm.value.preparedBy);

  if (this.crForm.value.fromDate) {
    formData.append('fromDate', this.crForm.value.fromDate.toString());
  }

  if (this.crForm.value.toDate) {
    formData.append('toDate', this.crForm.value.toDate.toString());
  }

  if (this.selectedFile) {
    formData.append('file', this.selectedFile);
  }

  this.apiService.postCrChanges(formData).subscribe({
    next: (res: any) => {
      console.log('CR API Response:', res);
      this.dialogRef.close(res);

      if(res[0].dataInserted === true){
        this.snackBar.open('CR Raised Successfully', 'OK', {
        duration: 5000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom'
      });

      this.dialogRef.close({success:true})
      }
    },
    error: (err) => {
      console.error('Error:', err);
    }
  });

}

}
