import { Component, OnInit  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from '../components/login/login';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 
import { Member } from '../member/member';
import { Members } from '../components/members/members';
import { MemberService } from '../components/member-service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Login,CommonModule,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
MemArr: any[] = [];

  constructor(private membersService: MemberService) {}

  ngOnInit(): void {
    this.MemArr = this.membersService.getMembers();
  }
  
}
