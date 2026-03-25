import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UserDetails } from 'src/app/models/userDetails';
import { UserService } from 'src/app/services/user-service';

@Component({
  selector: 'pla-feedback-dialog-modal',
  templateUrl: './feedback-dialog-modal.component.html',
  styleUrls: ['./feedback-dialog-modal.component.css'],
})
export class FeedbackDialogModalComponent implements OnInit {
  public submitted: boolean = false;
  public fetching: boolean = true;
  public loading: boolean = false;
  public error?: string = undefined;
  public feedbackForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    summary: new FormControl('', [Validators.required]),
  });

  constructor(private userService: UserService) {
    this.userService.getNullableUserDetails((_: UserDetails) => {
      this.fetching = false;
      if (_ != null) this.feedbackForm.controls['email'].setValue(_.email);
    });
  }

  ngOnInit(): void {}

  public submit(): void {
    this.error = undefined;
    var data = this.feedbackForm.getRawValue() as {
      email: string;
      summary: string;
    };
    if (data.email == undefined || data.email == '') {
      // this.error = 'Email is required';
      return;
    }
    if (data.summary == undefined || data.summary == '') {
      // this.error = 'Feedback is required';
      return;
    }
    this.loading = true;
    this.userService.sendFeedback(data, (status: boolean) => {
      this.loading = false;
      if (!status) {
        this.feedbackForm.clearValidators();
        this.error = 'Something went wrong';
      } else {
        this.submitted = true;
      }
    });
  }
}
