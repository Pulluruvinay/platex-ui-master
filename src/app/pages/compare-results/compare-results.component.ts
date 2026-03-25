import { Component, EventEmitter, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { ListingService } from 'src/app/services/listing-service';
import { FormattedPlateResponse } from 'src/app/models/formattedPlateResponse';
import { RegistrationService } from 'src/app/services/registration-service';

@Component({
  selector: 'pla-compare-results',
  templateUrl: './compare-results.component.html',
  styleUrls: ['./compare-results.component.css'],
})
export class CompareResultsComponent implements OnInit {
  public loading: boolean = false;
  public registration: string;
  public registrationEntered: boolean = false;

  public includeTransfer: boolean = false;
  public includePhysical: boolean = false;
  public updateResults: EventEmitter<{ transfer: boolean; physical: boolean }> =
    new EventEmitter<{ transfer: boolean; physical: boolean }>();

  constructor(
    public httpClient: HttpClient,
    private _Activatedroute: ActivatedRoute,
    private listingService: ListingService,
    private registrationService: RegistrationService
  ) {
    var reg = this._Activatedroute.snapshot.paramMap.get('registration');
    if (reg == null) return;
    this.registration = reg;
    this.registrationEntered = true;
    this.registrationService
      .FormatRegistration(reg)
      .subscribe((formattedResp: FormattedPlateResponse) => {
        if (
          formattedResp.formattedRegistration == null ||
          formattedResp.formattedRegistration == ''
        )
          return;
        this.registration = formattedResp.formattedRegistration;
        this.createResultsList();
      });
  }

  ngOnInit(): void {}

  public createResultsList(): void {
    this.updateResults.emit({
      transfer: this.includeTransfer,
      physical: this.includePhysical,
    });
  }
}
