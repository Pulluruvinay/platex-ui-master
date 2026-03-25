import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { LoginModel } from 'src/app/models/loginModel';
import { RegisterModel } from 'src/app/models/registerModel';
import { SessionService } from 'src/app/services/session-service';

@Component({
  selector: 'pla-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
})
export class RegisterComponent implements OnInit {
  public registerModel: RegisterModel = new RegisterModel();
  public registerErrors: string[] = [];
  public loading: boolean = false;

  public registerForm = new FormGroup({
    email: new FormControl(this.registerModel.email, [
      Validators.required,
      Validators.email,
    ]),
    firstName: new FormControl(this.registerModel.firstName, [
      Validators.required,
    ]),
    lastName: new FormControl(this.registerModel.lastName, [
      Validators.required,
    ]),
    password: new FormControl(this.registerModel.password, [
      Validators.required,
    ]),
    passwordRepeat: new FormControl(this.registerModel.passwordRepeat, [
      Validators.required,
    ]),
  });

  constructor(
    private sessionService: SessionService,
    private snackbar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {
    if (sessionService.isLoggedIn()) {
      this.router.navigate(['/account']);
    }
  }

  ngOnInit(): void {
    this.initializeGoogleSignIn();
    this.handleSocialRedirect();
  }

  public register(): void {
    if (this.registerForm.invalid) return;
    this.registerModel = (this.registerModel.email =
      this.registerForm.getRawValue()) as RegisterModel;
    this.registerModel.signupReason = 'standard';
    this.makeRegisterRequest(this.registerModel);
  }

  public login(): void {
    this.router.navigate(['/login']);
  }

  private initializeGoogleSignIn(): void {
    // Wait for Google Identity Services library to load
    const checkGoogleLoaded = setInterval(() => {
      if (typeof (window as any).google !== 'undefined') {
        clearInterval(checkGoogleLoaded);
        this.renderGoogleButton();
      }
    }, 100);

    // Timeout after 10 seconds
    setTimeout(() => {
      clearInterval(checkGoogleLoaded);
    }, 10000);
  }

  private renderGoogleButton(): void {
    const clientId = environment.googleClientId;
    if (!clientId) return;
    (window as any).google.accounts.id.initialize({
      client_id: clientId,
      callback: (response: any) => this.handleGoogleCredentialResponse(response),
      auto_select: false,
    });

    // Render the Google Sign-In button
    const buttonContainer = document.getElementById('g_id_signin_register');
    if (buttonContainer) {
      (window as any).google.accounts.id.renderButton(
        buttonContainer,
        {
          theme: 'outline',
          size: 'large',
          width: buttonContainer.offsetWidth,
          text: 'signup_with',
          shape: 'rectangular',
        }
      );
    }
  }

  private handleGoogleCredentialResponse(response: any): void {
    if (!response.credential) {
      this.snackbar.open('Google sign-up was cancelled or failed', 'Close', { duration: 5000 });
      return;
    }

    this.loading = true;
    this.sessionService.handleGoogleLogin(
      response.credential,
      'register-page',
      (success: boolean, message: string) => {
        if (!success) {
          this.snackbar.open(message, 'Close', { duration: 5000 });
          this.loading = false;
        } else {
          this.router.navigate(['/account']);
        }
      }
    );
  }

  public facebookLogin(): void {
    const returnUrl = window.location.origin + '/account';
    window.location.href = `/auth/facebook?returnUrl=${encodeURIComponent(returnUrl)}&signupReason=register-page`;
  }

  private handleSocialRedirect(): void {
    const social = this.route.snapshot.queryParamMap.get('social');
    const error = this.route.snapshot.queryParamMap.get('error');
    if (social !== 'facebook') return;

    if (error) {
      this.snackbar.open('Facebook sign-up failed. Please try again.', 'Close', { duration: 5000 });
      return;
    }

    this.loading = true;
    this.sessionService.RefreshToken().subscribe(
      () => {
        this.router.navigate(['/account']);
      },
      () => {
        this.loading = false;
        this.snackbar.open('Facebook sign-up failed. Please try again.', 'Close', { duration: 5000 });
      }
    );
  }

  private makeRegisterRequest(registerDetails: RegisterModel): void {
    this.registerErrors = [];
    this.loading = true;
    this.sessionService.register(
      registerDetails,
      (success: boolean, message: string, errors: string[]) => {
        if (success) {
          this.router.navigate(['/login']).then(() => {
            this.snackbar.open('Sign up complete!', 'Close', {
              duration: 3000,
            });
          });
          this.makeLoginRequest(
            this.sessionService.registerToLogin(registerDetails)
          );
        } else {
          this.loading = false;
          if (errors.length > 0) {
            this.registerErrors = errors.slice(0, 1);
            this.snackbar.open(message, 'Close', { duration: 5000 });
          } else {
            this.snackbar.open('Unknown error occured', 'Close', {
              duration: 5000,
            });
          }
        }
      }
    );
  }

  private makeLoginRequest(loginDetails: LoginModel): void {
    this.sessionService.login(
      loginDetails,
      (success: boolean, message: string) => {
        if (!success) {
          this.snackbar.open(message, 'Close', { duration: 5000 });
        } else {
          this.router.navigate(['/account']);
        }
      }
    );
  }
}
