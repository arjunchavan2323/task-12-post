import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PostDashboardComponent } from './shared/component/post-dashboard/post-dashboard.component';
import { PostFormComponent } from './shared/component/post-form/post-form.component';
import { PostCardComponent } from './shared/component/post-card/post-card.component';
import { GetconfirmComponent } from './shared/component/getconfirm/getconfirm.component';
import{MatButtonModule}from'@angular/material/button'
import{MatSnackBarModule}from'@angular/material/snack-bar'
import{MatDialogModule}from'@angular/material/dialog'
import{MatIconModule}from'@angular/material/icon'
import{MatCardModule}from'@angular/material/card'
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AppComponent,
    PostDashboardComponent,
    PostFormComponent,
    PostCardComponent,
    GetconfirmComponent
  ],
  imports: [
    BrowserModule,
    MatSnackBarModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatDialogModule,
    MatIconModule,
    MatCardModule,
    FormsModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
