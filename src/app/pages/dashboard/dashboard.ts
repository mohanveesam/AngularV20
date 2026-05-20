import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  //1
  fruits = ["apple", "orage", "banana", "grape"]

  //2
users = [
  { id: 1, name: 'John', age: 25 },
  { id: 2, name: 'Sara', age: 30 },
  { id: 3, name: 'Mike', age: 28 }
];

  //3
  employees = [
  {
    id: 1,
    name: 'John',
    address: {
      city: 'Bangalore',
      pincode: 560001
    }
  },
  {
    id: 2,
    name: 'Sara',
    address: {
      city: 'Hyderabad',
      pincode: 500001
    }
  }
];
  //4
  numbers = [
  [1,2,3],
  [4,5,6],
  [7,8,9]
];

//4
students = [
{
  name: 'John',
  marks: [80, 75, 90]
},
{
  name: 'Sara',
  marks: [70, 85, 88]
}
];
}
