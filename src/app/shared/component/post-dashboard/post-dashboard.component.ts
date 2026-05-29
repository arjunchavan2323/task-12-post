import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../model/post';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
  editobjpost!:Ipost
postArr:Array<Ipost>=[
  {
    "userId": 1,
    "id": 4,
    "title": "eum et est occaecati",
    "body": "ullam et saepe reiciendis voluptatem adipisci\nsit amet autem assumenda provident rerum culpa\nquis hic commodi nesciunt rem tenetur doloremque ipsam iure\nquis sunt voluptatem rerum illo velit"
  },
  {
    "userId": 1,
    "id": 5,
    "title": "nesciunt quas odio",
    "body": "repudiandae veniam quaerat sunt sed\nalias aut fugiat sit autem sed est\nvoluptatem omnis possimus esse voluptatibus quis\nest aut tenetur dolor neque"
  },
  {
    "userId": 1,
    "id": 6,
    "title": "dolorem eum magni eos aperiam quia",
    "body": "ut aspernatur corporis harum nihil quis provident sequi\nmollitia nobis aliquid molestiae\nperspiciatis et ea nemo ab reprehenderit accusantium quas\nvoluptate dolores velit et doloremque molestiae"
  },
  {
    "userId": 1,
    "id": 7,
    "title": "magnam facilis autem",
    "body": "dolore placeat quibusdam ea quo vitae\nmagni quis enim qui quis quo nemo aut saepe\nquidem repellat excepturi ut quia\nsunt ut sequi eos ea sed quas"
  }
]
  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  postadd(postadd:Ipost){
    this.postArr.unshift(postadd)
    this._snackbar.opensnackbar(`Todo Item is ${postadd.title} Added successfully `)
  }

  ondelete(postid:number){
    let getindex=this.postArr.findIndex(p => (p.id===postid))
   let revemoved= this.postArr.splice(getindex, 1)
    this._snackbar.opensnackbar(`Todo Item is ${revemoved[0].title} Added successfully `)
    
  }

  oneditbtn(editpost:Ipost){
this.editobjpost=editpost
  }
  onupdate(updateobj:Ipost){
   let getindex=this.postArr.findIndex(p => (p.id===updateobj.id))
   this.postArr[getindex]=updateobj
    this._snackbar.opensnackbar(`Todo Item is ${updateobj.id} removed successfully `)

  }

}
