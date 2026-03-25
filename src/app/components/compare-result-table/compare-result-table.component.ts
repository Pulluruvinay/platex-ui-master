import { Component, EventEmitter, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CompareResult } from 'src/app/compare-result';
import { CompareService } from 'src/app/services/compare-service';
import { SearchingModalComponent } from '../searching-modal/searching-modal.component';

@Component({
  selector: 'pla-compare-result-table',
  templateUrl: './compare-result-table.component.html',
  styleUrls: ['./compare-result-table.component.css'],
})
export class CompareResultTableComponent implements OnInit {
  private _unMappedResults: CompareResult[];
  public results: CompareResult[];
  public noresults: CompareResult[];
  @Input() public plate: string;
  @Input() public showPlate: boolean;
  public isSearching: boolean = true;
  public searching: boolean = true;
  private minTime: number = 0; //7500;

  @Input() public updateResults: EventEmitter<{
    transfer: boolean;
    physical: boolean;
  }>;
  public includeTransfer: boolean = true;
  public includePhysical: boolean = true;

  private defaultError: string =
    "Something went wrong, we're aware of the problem and working on getting it fixed.";
  public errorMessage: string;

  constructor(
    private compareService: CompareService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    if (this.updateResults)
      this.updateResults.subscribe(
        (_: { transfer: boolean; physical: boolean }) => {
          this.includeTransfer = _.transfer;
          this.includePhysical = _.physical;
          this.createResultsList();
        }
      );
    if (this.plate != null && this.plate != '') this.compare();
    else this.isSearching = false;
  }

  public compareResultCount(): string {
    if (!this.results) return '0';
    return this.results.length.toString();
  }

  private createResultsList(): void {
    // calculate
    this.results = [];
    this.noresults = [];
    var r = JSON.parse(
      JSON.stringify(this._unMappedResults)
    ) as CompareResult[];
    r = this.compareService.calculateFoundRows(
      r,
      this.includeTransfer,
      this.includePhysical
    );

    var foundWarningResults = r.filter(
      (c) => c.status == 'FOUND' && c.message != null && c.calculated
    );
    var notFoundWarningResults = r.filter(
      (c) => c.status == 'NOT FOUND' && c.message != null && !c.calculated
    );

    var foundPOA = r.filter(
      (c) =>
        c.price <= 0 && c.status == 'FOUND' && c.message == null && c.calculated
    );
    this.results = r.filter(
      (c) =>
        c.status == 'FOUND' && c.message == null && c.price > 0 && c.calculated
    );
    this.results = this.results.concat(foundWarningResults);
    this.results = this.results.concat(foundPOA);
    this.results.sort((a, b) => a.total - b.total);

    this.noresults = r.filter(
      (c) => c.status == 'NOT FOUND' && c.message == null && !c.calculated
    );
    this.noresults = this.noresults.concat(notFoundWarningResults);
  }

  private compare(): void {
    var searchDialog = this.dialog.open(SearchingModalComponent, {
      disableClose: true,
      panelClass: 'no-padding',
    });

    var startTime = new Date();
    this.compareService.getPlateComparison(this.plate).subscribe(
      (r) => {
        if (r == null) {
          this.errorMessage = 'Invalid registration.';
          searchDialog.close();
          this.searching = false;
          return;
        }
        this.errorMessage = this.defaultError;
        var endTime = new Date();
        r.map((c) => {
          c.status_class = c.status.replace(' ', '');
          c.finance_pretty = c.finance
            ? 'Finance Available'
            : 'Finance Unavailable';
        });

        var timeTook = endTime.getTime() - startTime.getTime();
        var duration = Math.max(1, this.minTime - timeTook);

        setTimeout(() => {
          searchDialog.close();
          this._unMappedResults = r;
          this.createResultsList();
          this.searching = false;
        }, duration);
      },
      (err) => {
        this.searching = false;
      }
    );
  }
}
