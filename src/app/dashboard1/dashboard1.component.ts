import { Component, OnInit } from '@angular/core';
import { ClaimService } from '../services/claim.services';
import { Claim } from '../models/claim.model'; 
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
@Component({
  selector: 'app-dashboard1',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './dashboard1.component.html',
  styleUrls: ['./dashboard1.component.scss']
})
export class Dashboard1Component implements OnInit {
  claims: Claim[] = [];
  loading = true;
  error: string | null = null;

  constructor(private claimService: ClaimService) {}

  ngOnInit(): void {
    this.claimService.getClaims().subscribe({
      next: (data) => {
        this.claims = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load claims data';
        console.error(err);
        this.loading = false;
      }
    });
  }
  // Add new methods
    addNewClaim(): void {
      // Open a modal or navigate to add form
      console.log('Add new claim clicked');
    }

    editClaim(claim: Claim): void {
      // Open edit form with claim data
      console.log('Edit claim:', claim);
    }

	deleteClaim(claimId: number): void {
	  if (confirm('Are you sure you want to delete this claim?')) {
	    this.claimService.deleteClaim(claimId).subscribe({
	      next: () => {
	        // Remove from local array or refresh data
	        this.claims = this.claims.filter(claim => claim.claim_id !== claimId);
	      },
	      error: (err: any) => {  // Add type annotation here
	        console.error('Delete failed:', err);
	        this.error = 'Failed to delete claim';
	      }
	    });
	  }
	}
  }

