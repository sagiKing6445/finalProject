import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MemberService } from '../member-service';
import { CommonModule } from '@angular/common';
import { Member } from '../../member/member';
import { FormControl, FormGroup,ReactiveFormsModule  } from '@angular/forms';
@Component({
  selector: 'app-login',
  standalone: true, 
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
  
})



export class Login implements OnInit{
  
  constructor(private router: Router,private membersService: MemberService) {}

  
  MemArr: any[] = [];
  errorMessage: string = "";

form = new FormGroup({
  username: new FormControl(''),
  fileLink: new FormControl(''),
  password: new FormControl('')
});
  ngOnInit(): void {
    this.MemArr = this.membersService.getMembers();
  }
  find(username :string,password :string){

    this.membersService.findMember(username!, password!); 
  }
  goToMain(){
  
 const username = this.form.value.username;
    const password = this.form.value.password;
     const found = this.membersService.findMember(username!, password!);

    if (found) {
      this.errorMessage = "";
      this.router.navigate(['/Main']);
    } else {
      this.errorMessage = "Username or password is incorrect";
      
     }
    
  }
  goToSignUp(){
  
    const username = this.form.value.username ?? '';
    const fileLink = this.form.value.fileLink ?? '';
    const password = this.form.value.password ?? '';
    const found = this.membersService.findMember(username!, password!);
    const newMember  = new Member(username,fileLink,password);
    if (!found) {
      this.errorMessage = "welcome";
      this.membersService.addMember(newMember);
    } else {
      this.errorMessage = "Username or password is alreay in use";
      
     }
    
  }
  goToDelete(){
    const username = this.form.value.username ?? '';
    const password = this.form.value.password ?? '';
    const found = this.membersService.findMember(username, password);
   
    if (found) {
      this.errorMessage = "we didnt even want you here ";
      this.membersService.removeMember(found);
    } else {
      this.errorMessage = "";
      
     }
  }
}
