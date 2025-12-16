import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

interface Project {
  project_name: string;
}

@Injectable({
  providedIn: 'root',
})
export class Apiservice {

  private http = inject(HttpClient);

  getAllUsers() {
    return this.http.get(
      'https://api.freeprojectapi.com/api/GoalTracker/getAllUsers'
    );
  }

  getUserById(userId: number) {
    return this.http.get(
      'https://api.freeprojectapi.com/api/GoalTracker/getUserById?id=' + userId
    );
  }

  loginUser(login: any) {
    return this.http.post(
      'https://neightn.styra.in/webhook/login',
      login
    );
  }

 getAllProjects() {
    return this.http.get<Project[]>(
      'https://neightn.styra.in/webhook/getProjects'
    );
  }

  postCrChanges(formData:FormData){
    return this.http.post(
      'https://neightn.styra.in/webhook/addCr',
      formData
    )
  }

  getAllCR(){
    return this.http.get(
      'https://neightn.styra.in/webhook/getCr'
    )
  }

  saveMeeting(meeting:any){
    return this.http.post(
      'https://neightn.styra.in/webhook/startMeeting',meeting
    )
  }

  updateMeeting(crId:any){
    return this.http.post(
      'https://neightn.styra.in/webhook/updateMeeting',crId
    )
  }

  postChanges(formChanges:FormData){
    return this.http.post(
      'https://neightn.styra.in/webhook/addChanges',formChanges
    )
  }

  getChanges(){
    return this.http.get(
      'https://neightn.styra.in/webhook/getChanges'
    )
  }

}
