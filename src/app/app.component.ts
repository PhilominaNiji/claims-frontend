import { Component } from '@angular/core';
import { RouterOutlet, RouterModule} from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { ClaimSearchComponent } from './claim-search/claim-search.component';
import { ErrorPageComponent } from './pages/error-page/error-page.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterModule, ErrorPageComponent, ClaimSearchComponent],
  templateUrl: './app.component.html',

  styleUrls: ['./app.component.scss']
})
export class AppComponent { 
	title = 'claim-search-ui';
}
