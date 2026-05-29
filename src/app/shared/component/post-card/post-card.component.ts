import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipost } from '../../model/post';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input()getpost!:Array<Ipost>
@Output()emitremove:EventEmitter<number>=new EventEmitter<number>()
@Output()emitedit:EventEmitter<Ipost>=new EventEmitter<Ipost>()

  constructor(private _matdailog : MatDialog) { }

  ngOnInit(): void {
  }

  ondelete(poid:number){

   let config=new MatDialogConfig()
   config.width='400px'
   config.disableClose=true
   config.data=`Are sure delete data form db`
   let matref=this._matdailog.open(GetconfirmComponent, config)
   matref.afterClosed()
   .subscribe((isconform) => {
    if(isconform){
   this.emitremove.emit(poid)
    }
   })
  }

  trackbystudent(index :number, student:Ipost){
    return student.id
  }

  oneditbtn(post:Ipost){
this.emitedit.emit(post)
  }

}
