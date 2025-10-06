export interface Claim {
  selected: any;
  claim: string;
  claim_id: number;
  adjusting_office: string;
  claimant: string;
  ssn: string ;
  status: string;
  incident_date: string;
  incident_type: string ;
  broker_name: string ;
  insured: string;
  insurer: string ;
  examiner: string;
  supervisor: string ;
  accepted: string ;
  denied: string ;
  closed: string ;
  employee: string ;
  jurisdiction: string ;
  jurisdiction_claim_number: string ;
  body_part: string ;
  org1_code: string ;
  org2_code: string ;
  add_date: string;   // ⚡ notice the quotes for space
}
