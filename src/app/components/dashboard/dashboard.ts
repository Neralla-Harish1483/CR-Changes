import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { DashBoardDialog } from '../../DialogBoxes/dashBoardDialog/dash-board-dialog/dash-board-dialog';
import { NgZone,ChangeDetectorRef } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { Apiservice } from '../../services/apiservice';
import { MeetDialog } from '../../DialogBoxes/meetDialog/meet-dialog/meet-dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

export interface Cr {
  cr_id: number;
  project: string | null;
  subject: string | null;
  description: string | null;
  from_date: string | null;
  to_date: string | null;
  prepared_by: string | null;
  cr_file: string | null;
  project_id: number | null;
  statusid : number
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule,MatDialogModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})


export class Dashboard implements OnInit{

  constructor(private dialog: MatDialog,
    private ngZone : NgZone,
    private cd : ChangeDetectorRef,
    private apiService : Apiservice,
    private snackBar :MatSnackBar
  ) {}

  crSubject = signal<any>('');
  projects = signal<any>('')
  crChanges = signal<any[]>([]);


  ngOnInit(): void {
    this.getAllCr()
    this.getAllProjects()
    this.getAllCrChanges()
  }
  roleId  = sessionStorage.getItem('roleId')

  crList = signal<Cr[]>([]);

  selectedCr: any = null;

  filterCrId : any [] = []

  selectedCrId : any [] =[]

  filterCrChanges : any [] = []
  showAiPanel = signal<boolean>(false)
  defaultStatus = {
    statusid : 0,
    text : 'Please select the CR To view status',
    color : '#9e9e9e',
  }

  selectedSubject = '';
  defaultSubject = 'Please select a CR number to view the subject.';
  newComment: string = '';


  openAddCommentDialog() {
    console.log('open comment dialog');
    
    if (this.selectedCrId.length===0) {
      alert('Please select a CR first');
      return;
    }

    if (!this.newComment.trim()) {
      alert('Please enter a Comment Subject');
      return;
    }

    const dialogRef = this.dialog.open(DashBoardDialog, {
      width: '800px',
      data: {
        subject: this.newComment.toUpperCase(),
        crSubject: this.selectedCrId[0]?.subject || ''
        
      }
    });

    console.log('cr subject data: ',this.crSubject);


    dialogRef.afterClosed().subscribe((result: any) => {

      if (!result) return;

      console.log("Incoming comments from dashBoardDialog:", result);

      // Create FormData for API
      const formData = new FormData();
      formData.append("subject", result.subject);
      formData.append("crSubject", this.selectedCrId[0]?.subject ?? "");
      formData.append("description", result.description);
      formData.append("submittedBy", result.submittedBy);
      formData.append('fielPath',result.filePath)
      formData.append('crId',this.selectedCrId[0].cr_id)
      formData.append('project',this.selectedCrId[0].project)
      formData.append('projectId',this.selectedCrId[0].project_id)


      if (result.file) {
        formData.append("file", result.file);
      }

      this.apiService.postChanges(formData).subscribe({
        next: (res: any) => {
          console.log("API Response:", res);

          if(res[0].executed==='success'){
            this.snackBar.open('Change Added Successfully',
              'Ok',{
                duration : 4000
              }
            )
          }
          else{
            this.snackBar.open('Error in adding of Changes')
          }

          this.newComment = "";
          this.cd.detectChanges();
        },
        error: (err) => {
          console.error("Error saving comment:", err);
         this.snackBar.open('Something went wrong')
        }
      });

});


  }

  newCr(){
    const dialogRef = this.dialog.open(DashBoardDialog, {
    width: '600px',
    maxWidth: '90vw',
    height: 'auto',
    maxHeight: '100vh',
    panelClass: 'custom-dialog'
  });

  dialogRef.afterClosed().subscribe((result:any)=>{
    if(result?.success){
      this.getAllCr()
    }
  })
  }

   openCr(cr:any){
    if(this.selectedCr?.cr_id === cr.cr_id){
      this.selectedCr = null
    }
    else{
      this.selectedCr= cr
    }
    }


    getAllCr() {
      this.apiService.getAllCR().subscribe({
        next: (res: any) => {
          console.log('RAW API RESPONSE:', res);
          const validCr = res.filter((cr:any) => cr.subject !== null);
          this.crList.set(validCr)
          console.log(this.crList());
          
        },
        error: (err) => {
          console.error('API Error:', err);
        }
      });
    }

    openAi(){
      this.showAiPanel.set(true)
    }
    closeAi(){
      this.showAiPanel.set(false)
    }

    getAllProjects(){
      this.apiService.getAllProjects().subscribe({
        next:(res:any)=>{
          console.log('Projects List:',res);
          this.projects.set(res)
          console.log('projects data from signals: ',this.projects());       
        }

      })
    }

    

    onProjectChange(event:Event){
      const selectedProjectname = (event.target as HTMLInputElement).value
      console.log(selectedProjectname);
      
      // this.selectedCrId = []
      this.filterCrId = this.crList().filter(
        cr => cr.project === selectedProjectname
      ) 
      console.log('filter cr id:',this.filterCrId);
    }

    onCrIdChange(event: Event) {
      const selected = Number((event.target as HTMLInputElement).value);
      console.log('selected cr id:', selected);

      this.selectedCrId = this.crList().filter(cr => cr.cr_id === selected);
      console.log('after selecting CR:', this.selectedCrId);

      this.filterCrChanges = this.crChanges().filter(change =>
        change.cr_id === selected
      );

      console.log('Filtered CR Changes:', this.filterCrChanges);
    }


    getStatusText(statusId: number): string {
      switch (statusId) {
        case 1: return 'New';
        case 2: return 'In Progress';
        case 3: return 'Closed';
        default: return this.defaultStatus.text
      }
    }

    getStatusColor(statusId: number): string {
      switch (statusId) {
        case 1: return 'green';
        case 2: return 'orange';
        case 3: return 'red';
        default: return this.defaultStatus.color
      }
    }

    getStatusShort(statusId:number):string{
      switch(statusId)
      {
        case 1 : return 'N';
        case 2 : return 'P'
        case 3 : return 'C'
        default : return '-'
      }
    }

    openMeet(crId:Number){
      this.dialog.open(MeetDialog,{
        width:'450px',
        data : {crId}
      })
      
    }

    getAllCrChanges(){
      this.apiService.getChanges().subscribe({
        next:(res:any)=>{
          console.log('Before crChanges signal: ',this.crChanges());
          this.crChanges.set(res)
          console.log('After crChanges signal: ',this.crChanges());
          
        }
      })
    }

    
}
