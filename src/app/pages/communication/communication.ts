import { Component } from '@angular/core';
import { Child } from "./child/child";

@Component({
  selector: 'app-communication',
  imports: [Child],
  templateUrl: './communication.html',
  styleUrl: './communication.css',
})
export class Communication {

  parent = "This Message Frm Parent"
  child = ""
  fromchild(data:any){
    this.child=data;
  }
}
