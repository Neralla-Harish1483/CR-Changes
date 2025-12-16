import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../services/apiservice';
import { LoginClass } from '../../models/loginClass';

@Component({
  selector: 'app-api',
  imports: [],
  templateUrl: './api.html',
  styleUrl: './api.css',
})
export class Api implements OnInit{

  userId : number = 6944;

  login = new LoginClass();
  constructor(private apiService: Apiservice){

  }

  ngOnInit(): void {
    this.getAllUsers();
  }
  getAllUsers() {
    this.apiService.getAllUsers().subscribe((res: any) =>{
      console.log(res);
    });
  }

  getUserBYId(){
    this.apiService.getUserById(this.userId).subscribe((res:any)=>{
      console.log(res);    
    })
  }
  
  doLogin(){
    this.login.emailId = "string";
    this.login.password = "string";
    this.apiService.loginUser(this.login).subscribe((res:any)=>{
      console.log(res);   
    })
  }
}
