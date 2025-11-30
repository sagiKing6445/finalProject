import { Component, Input, Output, EventEmitter }  from '@angular/core';
import { Member } from '../../member/member';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';  

@Component({
  standalone: true,
  selector: 'app-members-component',
  imports: [CommonModule,FormsModule],
  templateUrl: './members-component.html',
  styleUrl: './members-component.css',
})
export class MembersComponent {
@Input() 
    public pro: Member = new Member();
    @Output() 
    public notify: EventEmitter<string> = new EventEmitter<string>();
  
    sendNotification() {
       if (this.pro.username) {
      this.notify.emit(`${this.pro.fileLink}`);
       }
    }
}
