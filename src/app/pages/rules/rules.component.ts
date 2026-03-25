import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'pla-rules',
  templateUrl: './rules.component.html',
  styleUrls: ['./rules.component.css']
})
export class RulesComponent implements OnInit {

  @ViewChild('rules', { static: true })
  public rules_element: HTMLElement;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
  }

  private makeRequest(): Observable<string> {
    return this.http.get<string>("http://lukestonier.com/Clients/HughSimpson/static_files/rules.json");
  }
}
