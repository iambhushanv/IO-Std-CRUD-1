import { Component, OnInit } from '@angular/core';
import { Istd } from '../../models/std';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {
editStdObj !: Istd

   stdArr: Array<Istd> = [
    {
      fname: 'Jhon',
      lname: 'Doe',
      email: 'jhon@gmail.com',
      contact: 1234567890,
      stdId: '123',
      isActive: true
    },
    {
      fname: 'Michael',
      lname: 'Johnson',
      email: 'michael@gmail.com',
      contact: 9876543210,
      stdId: '124',
      isActive: false
    },
    {
      fname: 'Emily',
      lname: 'Davis',
      email: 'emily@gmail.com',
      contact: 9123456780,
      stdId: '125',
      isActive: true
    },

  ]

  constructor(
    private _snackBar : SnackbarService

  ) { }

  ngOnInit(): void {
  }

   getnewStd(std: Istd){
    this.stdArr.unshift(std)
    this._snackBar.openSnackBar(`The student with id ${std.stdId} is added successfully !!!`)

  }
  
  geteditStd(obj: Istd){
    this.editStdObj = obj
  }

   getupdatedstd(obj: Istd){
    let getIndex = this.stdArr.findIndex(s => s.stdId === obj.stdId)
    this.stdArr[getIndex] = obj
    this._snackBar.openSnackBar(`The student with id ${obj.stdId} is upadated successfully !!!`)
  }

  getremoveId(id:string){
    let getIndex = this.stdArr.findIndex(s => s.stdId === id)
    this.stdArr.splice(getIndex, 1)
    this._snackBar.openSnackBar(`The student with id ${id} is removed successfully !!!`)
  }

}
