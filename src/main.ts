import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  providers: [importProvidersFrom(HttpClientModule)]
}).catch(err => console.error(err));

// main.ts should use bootstrapApplication with appConfig
/*import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { LoginComponent } from './app/pages/login/login.component';
import { ErrorPageComponent } from './app/pages/error-page/error-page.component';
import { AppComponent } from './app/app.component';
import { HttpClientModule } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { importProvidersFrom } from '@angular/core';
import { CreateAccountComponent } from './app/pages/create-account/create-account.component';
import { ForgotPasswordComponent } from './app/pages/forgot-password/forgot-password.component';
import { provideRouter } from '@angular/router';
bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(HttpClientModule), 
	provideAnimationsAsync(),  // ✅ HttpClient available globally
	provideRouter([                              // add standalone routes
	      { path: '', component: LoginComponent },
	      { path: 'claim-search', component: ClaimSearchComponent },
	      { path: 'create-account', component: CreateAccountComponent },
	      { path: 'forgot-password', component: ForgotPasswordComponent },
	      { path: 'error', component: ErrorPageComponent },
	      { path: '**', redirectTo: '/error', data: { statusCode: 404, message: 'Page Not Found' } }
	    ])
]
}).catch(err => console.error(err));
*/