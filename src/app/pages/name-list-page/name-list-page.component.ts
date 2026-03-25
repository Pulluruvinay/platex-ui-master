import { Component, EventEmitter, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { ActivatedRoute, Router } from '@angular/router';
import { ResultType } from 'src/app/components/search-result-table/search-result-table.component';
import { Country } from 'src/app/models/country';
import { NamePlateResponse } from 'src/app/models/namePlateResponse';
import { Registration } from 'src/app/models/registration';
import { RegistrationService } from 'src/app/services/registration-service';
import { SearchService } from 'src/app/services/search-service';

@Component({
  selector: 'pla-name-list-page',
  templateUrl: './name-list-page.component.html',
  styleUrls: ['./name-list-page.component.css'],
})
export class NameListPageComponent implements OnInit {
  public alphabet: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  public countries: Country[] = [];
  public selectedCountry: Country = null;
  public results: Registration[] = [];
  public hideEvent: EventEmitter<any> = new EventEmitter<any>();
  public resultChange: EventEmitter<any> = new EventEmitter<any>();
  public pagination: EventEmitter<any> = new EventEmitter<any>();
  public resultType: ResultType = ResultType.Term;

  public nextPageIndex: number = 0;
  private hasNext: boolean = false;

  private countryCode: string = 'GB';
  private selectedAlphabet: string = this.alphabet[0];

  public loading: boolean = true;

  constructor(
    private searchService: SearchService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private registrationService: RegistrationService
  ) {
    this.pagination.subscribe((event: PageEvent) => {
      if (event.length == this.results.length && this.hasNext) this.search();
    });

    this.hideEvent.subscribe((res) => {
      this.searchService.hideNamePlate(res.plate_id);
    });

    this.countryCode = this.activatedRoute.snapshot.paramMap.get('countryCode');
    this.selectedAlphabet =
      this.activatedRoute.snapshot.paramMap.get('firstLetter');

    if (
      this.selectedAlphabet == '' ||
      this.selectedAlphabet == null ||
      this.countryCode == '' ||
      this.countryCode == null
    ) {
      this.countryCode = 'GB';
      this.selectedAlphabet = this.alphabet[0];
    }

    this.searchService.getNameCountries((countries) => {
      this.countries = countries;

      this.selectedCountry = this.countries.filter(
        (c) => c.code.toUpperCase() == this.countryCode.toUpperCase()
      )[0];

      this.search();
    });
  }

  ngOnInit(): void {}

  public selectCountry(): void {
    this.countryCode = this.selectedCountry.code;
    this.updateRoute();
  }

  public selectLetter(letter: string): void {
    this.selectedAlphabet = letter;
    this.updateRoute();
  }

  private updateRoute(): void {
    this.router.navigate([
      `/search-names/${this.countryCode}/${this.selectedAlphabet}`,
    ]);
  }

  private search(): void {
    this.searchService.fetchNamePlates(
      this.nextPageIndex,
      this.countryCode,
      this.selectedAlphabet,
      (res: NamePlateResponse) => {
        this.loading = false;
        this.nextPageIndex = res.nextPageIndex;
        this.hasNext = res.next;

        res.results.map((r) => {
          if (r.registration == null) {
            return;
          }
          r.registration['term'] = r.name;
          r.registration['plate_id'] = r.id;
        });
        var registrations = res.results.map((r) => r.registration);
        var formatted =
          this.registrationService.formatRegistrations(registrations);
        this.results = this.results.concat(formatted);
        this.resultChange.emit(this.results);
      }
    );
  }
}
