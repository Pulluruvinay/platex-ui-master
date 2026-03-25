import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { LoginModel } from 'src/app/models/loginModel';
import { RegisterModel } from 'src/app/models/registerModel';
import { SessionService } from 'src/app/services/session-service';

@Component({
  selector: 'pla-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css'],
})
export class LoginPageComponent implements OnInit {
  public loginModel: LoginModel = new LoginModel();
  public registerModel: RegisterModel = new RegisterModel();
  public loading: boolean = false;

  constructor(
    private sessionService: SessionService,
    private snackbar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {
    if (sessionService.isLoggedIn()) {
      this.router.navigate([this.sessionService.getSuccessRoute()]);
    }
  }

  ngOnInit(): void {
    this.initializeGoogleSignIn();
    this.handleSocialRedirect();
  }

  public login(): void {
    this.makeLoginRequest(this.loginModel);
  }

  public signUp(): void {
    this.router.navigate(['/register']);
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
    const buttonContainer = document.getElementById('g_id_signin');
    if (buttonContainer) {
      (window as any).google.accounts.id.renderButton(
        buttonContainer,
        {
          theme: 'outline',
          size: 'large',
          width: buttonContainer.offsetWidth,
          text: 'signin_with',
          shape: 'rectangular',
        }
      );
    }
  }

  private handleGoogleCredentialResponse(response: any): void {
    if (!response.credential) {
      this.snackbar.open('Google sign-in was cancelled or failed', 'Close', { duration: 5000 });
      return;
    }

    this.loading = true;
    this.sessionService.handleGoogleLogin(
      response.credential,
      'login-page',
      (success: boolean, message: string) => {
        if (!success) {
          this.snackbar.open(message, 'Close', { duration: 5000 });
          this.loading = false;
        } else {
          var route = this.sessionService.getSuccessRoute();
          setTimeout(() => {
            this.router.navigate([route]);
          }, 500);
        }
      }
    );
  }

  public facebookLogin(): void {
    const returnUrl = window.location.origin + (this.sessionService.getSuccessRoute() || '/account');
    window.location.href = `/auth/facebook?returnUrl=${encodeURIComponent(returnUrl)}&signupReason=login-page`;
  }

  private handleSocialRedirect(): void {
    const social = this.route.snapshot.queryParamMap.get('social');
    const error = this.route.snapshot.queryParamMap.get('error');
    if (social !== 'facebook') return;

    if (error) {
      this.snackbar.open('Facebook login failed. Please try again.', 'Close', { duration: 5000 });
      return;
    }

    this.loading = true;
    this.sessionService.RefreshToken().subscribe(
      () => {
        const route = this.sessionService.getSuccessRoute();
        this.router.navigate([route]);
      },
      () => {
        this.loading = false;
        this.snackbar.open('Facebook login failed. Please try again.', 'Close', { duration: 5000 });
      }
    );
  }

  private makeLoginRequest(loginDetails: LoginModel): void {
    this.loading = true;
    this.sessionService.login(
      loginDetails,
      (success: boolean, message: string) => {
        if (!success) {
          this.snackbar.open(message, 'Close', { duration: 5000 });
          this.loading = false;
        } else {
          var route = this.sessionService.getSuccessRoute();
          setTimeout(() => {
            this.router.navigate([route]);
          }, 500);
        }
      }
    );
  }
}
