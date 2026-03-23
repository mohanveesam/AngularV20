import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {

  @Input() messagefromparent !: string;
  @Output() messagetoparent =new EventEmitter<string>();


  sendtoparent(){
    this.messagetoparent.emit("Data passing from child.")
  }
}
