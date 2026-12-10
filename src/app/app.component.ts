import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'template-form';

  @ViewChild('SignUpForm') SignUpFormRef ! : NgForm;


  onSignUp() {
    console.log(this.SignUpFormRef)
    this.SignUpFormRef.resetForm();
  }
}
