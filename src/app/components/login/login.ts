import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule, Router } from '@angular/router';
import { LoginClass } from '../../models/loginClass';
import { Apiservice } from '../../services/apiservice';
import { MatDialog } from '@angular/material/dialog';
import { LoginDialog } from '../../DialogBoxes/login_Register_Dialog_Box/login-dialog/login-dialog';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatButtonModule,
    RouterModule,
    CommonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginForm = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required])
  });

  constructor(private router: Router,
    private apiService:Apiservice,
    private dialog:MatDialog

  ) {}

onSubmit() {
  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    return;
  }

  const loginPayload: LoginClass = {
    emailId: this.loginForm.value.username!,
    password: this.loginForm.value.password!
  };

  this.apiService.loginUser(loginPayload).subscribe({
    next: (res: any) => {
      console.log('Login API Response:', res);
      

      const data = Array.isArray(res) ? res[0] : res;
      console.log(data.details?.role_id);
      

      if (data?.found === true) {
        const roleId = data?.details?.role_id
        const dialogRef = this.dialog.open(LoginDialog,{
          data:{
            title : "Success",
            message : "Login SucessFully"
          },
          disableClose:true
        })

        dialogRef.afterClosed().subscribe(()=>{
          if(roleId != undefined && roleId != null){
            sessionStorage.setItem('roleId',roleId.toString())
          }
          this.router.navigate(['/dashboard']);
        })

      } 
      else {
        this.dialog.open(LoginDialog,{
          data : {
            title : "Error",
            message :"Inalid User name or Password"
          }
        })
      }
    },
    error: (err) => {
      this.dialog.open(LoginDialog,{
        data:{
          title:'Error',
          message : 'Login Failed, Please Try Again'
        }
      })
    }
  });
}


}
