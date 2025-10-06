import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule,FormBuilder, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClaimService } from '../services/claim.services';
import { Claim } from '../models/claim.model';   // ✅ import model
import { HostListener, ElementRef } from '@angular/core';
import * as XLSX from 'xlsx';
// Move interface outside the class
/*export interface ClaimData {
  claim: string;
  claimId: string;
  adjOffice: string;
  claimant: string;
  ssn: string;
  status: string;
  incidentDate: string;
  type: string;
  brokerName: string;
  insured: string;
  insurer: string;
  examiner: string;
  supervisor: string;
  accepted: string;
  denied: string;
  closed: string;
  employee: string;
  jurisdiction: string;
  jurisdictionClaimNumber: string;
  bodyPart: string;
  org1: string;
  org2: string;
  addDate: string;
}*/

@Component({
  selector: 'app-claim-search',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './claim-search.component.html',
  styleUrls: ['./claim-search.component.css']
})
export class ClaimSearchComponent implements OnInit {
  claims:  (Claim & { selected?: boolean })[] = [];
  selectAll: boolean = false;
  showDownloadOptions = false;
  searchForm!: FormGroup; // declare the form
  //results: any[] = []; // Your search results
  // Make sure filters object exists
  filters: any = {};
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';
  selectedClaim: any = null;
  results: any[] = [];        // all data
  selectedRows: any[] = [];

  formattedIncidentDateFrom: string = '';
  formattedIncidentDateTo: string = '';

  constructor(private claimService: ClaimService,private fb: FormBuilder,private eRef: ElementRef) { }

  ngOnInit(): void {
	
	// Initialize the form
	  this.searchForm = this.fb.group({
	    quickSearch: [''],   // <-- Top-right quick search
	    // Add any other fields if needed later
	  });
	this.claimService.getClaims().subscribe({
	     next: (data) => {
			this.claims = data.map((c: Claim) => ({ ...c, selected: false }));

	       console.log('Claims fetched:', data);
	     },
	     error: (err) => {
	       console.error('Error loading claims:', err);
	     }
	   });
	 }
	 // ---------------------------
	   // Row click handler
	   // ---------------------------
	   /*onRowSelect(claim: Claim & { selected?: boolean }) {
		if (claim) {
		 // Map claim fields to your search form filters
	     const nameParts = claim.claimant ? claim.claimant.split(' ') : [];
	     this.filters.firstName = nameParts[0] || '';
	     this.filters.lastName = nameParts[1] || '';
	     this.filters.claimNumber = claim.claim_id;
	     this.filters.ssn = claim.ssn;
	     this.filters.status = claim.status;
	     this.filters.incidentDateFrom = claim.incident_date; // you can map to formattedIncidentDateFrom if needed
	     this.filters.incidentDateTo = claim.incident_date;   // optional
	     this.filters.employeeNumber = claim.employee;
	     this.filters.examiner = claim.examiner;
	     this.filters.brokerName = claim.broker_name;
	     this.filters.adjustingOfficer = claim.adjusting_office;
	     // Map other fields as needed
		console.log('Selected claim mapped to form:', this.filters);
		}
		 else {
		     // No row selected → clear form
		     this.filters = {};
		     this.selectedClaim = null;
		     this.formattedIncidentDateFrom = '';
		     this.formattedIncidentDateTo = '';
		   }
		  // this.selectedRows = rows;
		} */

	  // Toggle all rows when header checkbox changes
	   toggleAll() {
	     this.claims.forEach(claim => claim.selected = this.selectAll);
	   }

	   // Update header checkbox state when rows change
	   checkIfAllSelected() {
	     this.selectAll = this.claims.length > 0 && this.claims.every(claim => claim.selected);
	   }
	  
  formatDateInput(event: Event, type: 'from' | 'to') {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, ''); // remove non-digits

    if (value.length > 2 && value.length <= 4) {
      value = value.replace(/(\d{2})(\d+)/, '$1-$2');
    } else if (value.length > 4) {
      value = value.replace(/(\d{2})(\d{2})(\d+)/, '$1-$2-$3');
    }

    input.value = value;

    if (type === 'from') {
      this.formattedIncidentDateFrom = value;
      this.filters.incidentDate = value;
    } else {
      this.formattedIncidentDateTo = value;
      this.filters.toIncidentDate = value;
    }
  }

  formatSSN(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');

    if (value.length > 3 && value.length <= 5) {
      value = value.replace(/(\d{3})(\d+)/, '$1-$2');
    } else if (value.length > 5) {
      value = value.replace(/(\d{3})(\d{2})(\d+)/, '$1-$2-$3');
    }

    input.value = value;
    this.filters.ssn = value;
  }
  filteredItems: any[] = [];
  allItems: any[] = [
    { name: 'Item 1' },
    { name: 'Item 2' },
    { name: 'Item 3' },
    // add your data here
  ];

  onQuickSearch() {
	const value = this.searchForm.get('quickSearch')?.value || '';
    if (!value) {
      this.filteredItems = [];
      return;
    }
	this.filteredItems = this.claims
	    .filter(c =>
	      Object.values(c).some(v =>
	        typeof v === 'string' && v.toLowerCase().includes(value)
	      )
	    )  .slice(0, 5); // show top 5 results
	  console.log('Quick search results:', this.filteredItems);
	  
  }

  selectQuickItem(item: any) {
    this.searchForm.patchValue({ quickSearch: item.name });
    this.filteredItems = [];
	}
  
	onSearch() {
	  console.log('Searching with filters:', this.filters);

	  this.claimService.getFilteredClaims(this.filters).subscribe({
	    next: (data) => {
	      // Update table with only matching rows
	      this.claims = data.map(c => ({ ...c, selected: false }));
	      console.log('Filtered claims:', data);
	    },
	    error: (err) => {
	      console.error('Error fetching filtered claims:', err);
	    }
	  });
	}


  

  onReset() {
    this.filters = {};
    this.formattedIncidentDateFrom = '';
    this.formattedIncidentDateTo = '';
  }
  /*onRowSelects(rows: any[]) {
    this.selectedRows = rows;
  }*/

  toggleDownloadOptions() {
     this.showDownloadOptions = !this.showDownloadOptions;
   }

   @HostListener('document:click', ['$event'])
   clickOutside(event: Event) {
     if (!this.eRef.nativeElement.contains(event.target)) {
       this.showDownloadOptions = false;
     }
   }

  /*onDownload(format: 'csv' | 'xlsx') {
    if (!this.results || this.results.length === 0) return;

    if (format === 'csv') {
      const csvContent = this.results.map(row => Object.values(row).join(',')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "export.csv";
      link.click();
    } else if (format === 'xlsx') {
      const worksheet = XLSX.utils.json_to_sheet(this.results);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
      XLSX.writeFile(workbook, "export.xlsx");
    }
  }
*/
onDownload(format: 'csv' | 'xlsx') {
  // Use selected rows if any, otherwise use all results
  const data = this.selectedRows.length > 0 ? this.selectedRows : this.results;

  if (!data || data.length === 0) return;

  this.showDownloadOptions = false; // close dropdown after click

  if (format === 'csv') {
    const csvContent = data.map(row => Object.values(row).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "export.csv";
    link.click();
  } else if (format === 'xlsx') {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, "export.xlsx");
  }
}


  /*sortData(column: string) {
    this.claims.sort((a, b) => {
      const valA = a[column as keyof Claim] ? String(a[column as keyof Claim]).toLowerCase() : '';
      const valB = b[column as keyof Claim] ? String(b[column as keyof Claim]).toLowerCase() : '';
      return valA.localeCompare(valB);
    });
  }*/
  /*sortData(column: keyof Claim) {
    const direction = this.sortDirection === 'asc' ? 1 : -1;

    this.claims = [...this.claims.sort((a, b) => {
      const valA = a[column] ? String(a[column]).toLowerCase() : '';
      const valB = b[column] ? String(b[column]).toLowerCase() : '';

      return valA < valB ? -1 * direction : valA > valB ? 1 * direction : 0;
    })];

    // toggle direction
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
	console.log('After sort:', this.claims.map(c => c[column]));
}*/


sortData(column: keyof Claim) {
  if (this.sortColumn === column) {
    // toggle asc/desc
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
  } else {
    // new column sort
    this.sortColumn = column;
    this.sortDirection = 'asc';
  }
}
 /* // call backend API for sorted data
   this.claimService.getClaims({ 
     sortBy: this.sortColumn, 
     sortDir: this.sortDirection 
   }).subscribe(data => {
	console.log('Backend returned:', data.map(c => c.ssn)); 
	 this.claims = data.map(c => ({ ...c, selected: false }));
	 console.log('Sorted claims from server:', data); // log the actual returned data
  });
}*/
trackByClaimId(index: number, claim: Claim & { selected?: boolean }) {
  return claim.claim_id; // unique identifier
}

}
