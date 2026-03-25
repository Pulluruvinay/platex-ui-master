import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Registration } from 'src/app/models/registration';
import { SessionService } from 'src/app/services/session-service';
import { UserService } from 'src/app/services/user-service';

@Component({
  selector: 'pla-favourites-list',
  templateUrl: './favourites-list.component.html',
  styleUrls: ['./favourites-list.component.scss'],
})
export class FavouritesListComponent implements OnInit {
  public favourites: Registration[] = [];
  @Input('inline') public inline: boolean = false;
  @Input('searchVariantEnabled') public searchVariantEnabled: boolean = false;

  constructor(
    private sessionService: SessionService,
    private userService: UserService,
    private router: Router
  ) {
    this.userService.favouritesUpdated.subscribe((_: Registration[]) => {
      this.favourites = _;
    });
    if (!this.sessionService.isLoggedIn()) return;
    this.getFavourites();
  }

  ngOnInit(): void {}

  public openPlateDetail(registration: Registration): void {
    if (registration.plateOwner > -1) {
      this.router.navigate([`/plate-detail/${registration.registration}`]);
    }
  }

  public favouriteRegistration(
    clickEvent: Event,
    favourite: Registration
  ): void {
    clickEvent.stopPropagation();
    this.userService.favouriteRegistration(favourite);
  }

  private getFavourites(): void {
    if (this.favourites.length > 0) return;
    this.userService.getUserNotifies((_: Registration[]) => {});
    this.userService.getUserFavourites((_: Registration[]) => {
      this.favourites = _;
    });
  }
}
