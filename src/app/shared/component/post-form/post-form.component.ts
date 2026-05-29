import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from '../../model/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit, OnChanges {
@ViewChild('postform') postform!:NgForm
Isineditmode :boolean=false
@Output()emitpostadd :EventEmitter<Ipost>=new EventEmitter<Ipost>()
@Input()getpostobj!:Ipost
@Output()emitupdate :EventEmitter<Ipost>=new EventEmitter<Ipost>()

  constructor() { }

  ngOnInit(): void {
  }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getpostobj'].currentValue){
      this.Isineditmode=true
      this.postform.form.patchValue(this.getpostobj)
    }
  }

  onsubmit(){
if(this.postform.valid){
  let new_post:Ipost={
    ...this.postform.value,
    id:Date.now()
  }
  this.emitpostadd.emit(new_post)
  this.postform.reset()
}
  }

  onupdate(){
    if(this.postform.valid){
      let new_post:Ipost={
        ...this.postform.value,
        id:this.getpostobj.id
        
      }
      this.emitupdate.emit(new_post)
      this.postform.reset()
      this.Isineditmode=false

    }
  }

}
