import { Injectable } from '@angular/core';
import { Member } from '../member/member';

@Injectable({
  providedIn: 'root',
})
export class MemberService {
    MemArr = [new Member('sagi','file1','hello123'),new Member('oren','file2','hello124')]
   constructor() { }
   getMembers() {
    return this.MemArr;
  }

  addMember(member: any) {
    this.MemArr.push(member);
  }
  removeMember(member: any) {
  this.MemArr = this.MemArr.filter(
    m => !(m.username === member.username && m.password === member.password)
  );
}
  findMember(name: string, password: string) {
  return this.MemArr.find(m => m.username === name && m.password === password);
}

}
