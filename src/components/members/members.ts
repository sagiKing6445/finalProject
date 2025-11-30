import { Component, OnInit  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 
import { Member } from '../../member/member';
import { MembersComponent } from '../members-component/members-component';
import { MemberService } from '../member-service';
@Component({
    standalone: true,

  selector: 'app-members',
  imports: [CommonModule,FormsModule,MembersComponent,RouterOutlet],
  templateUrl: './members.html',
  styleUrl: './members.css',
})
export class Members implements OnInit {
  MemArr :any[] = [];
  constructor(private membersService: MemberService) {}
  ngOnInit(): void {
    this.MemArr = this.membersService.getMembers();
  }
  onNotify(message: string) {
      alert('enjoy your time here ' + message);
      }
}
