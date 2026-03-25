import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'pla-plate-info-panel',
  templateUrl: './plate-info-panel.component.html',
  styleUrls: ['./plate-info-panel.component.scss'],
})
export class PlateInfoPanelComponent implements OnInit {
  @Input() public expand: boolean = true;
  @Input() public defaultOpen: boolean = false;
  @Input() public title: string;
  @Input() public showHeader: boolean = true;

  constructor() {}

  ngOnInit(): void {}
}
