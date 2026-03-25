import { AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import SwiperCore, { Navigation, Pagination, Swiper, Thumbs } from 'swiper';
import { ImageKeyPair, ImageService } from 'src/app/services/image-service';
import { ChangeDetectorRef } from '@angular/core';
import { LargeImageModalComponent } from '../large-image-modal/large-image-modal.component';

SwiperCore.use([Navigation, Thumbs, Pagination]);

class ViewMode {
  constructor(public mode: 'plate' | 'car') {}
}

// class ImageSlide {
//   constructor(public id: number, public name: string, public image: string) {}
// }

@Component({
  selector: 'pla-plate-viewer',
  templateUrl: './plate-viewer.component.html',
  styleUrls: ['./plate-viewer.component.scss'],
})
export class PlateViewerComponent implements OnInit, AfterViewInit {
  public swiper: Swiper;
  public thumbSwiper: Swiper;
  public viewMode: ViewMode = new ViewMode('plate');
  @Input('registration') public registration: string;
  @Input('firstIssueDate') public firstIssueDate: string;
  @Input('viewModeText') public viewModeText: 'plate' | 'car' = 'plate';
  @Input('allowToggle') public allowToggle: boolean = false;
  @Input('showPlatesInSlide') public showPlatesInSlide: boolean = false;

  public loading: boolean = true;
  public selectedImage: string = 'plates';
  public loadedImages: ImageKeyPair[] = null;
  public defaultImage: ImageKeyPair = null;

  public swiperNavigation = {
    nextEl: '.swiper-nav.swiper-next',
    prevEl: '.swiper-nav.swiper-prev',
  };

  constructor(
    private dialog: MatDialog,
    private imageService: ImageService,
    private ref: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    if (
      !this.registration ||
      this.registration == '' ||
      this.registration == null
    )
      return;

    this.GetImages();
    this.setViewMode(this.viewModeText);
  }

  ngAfterViewInit(): void {}

  private GetImages(): void {
    const quickImage = this.imageService.getQuickConfig();
    this.loading = true;
    this.defaultImage = this.imageService.defaultImage;
    this.imageService.whenReady(() => {
      this.imageService.generateImageForAllConfigs(
        quickImage,
        this.registration,
        0,
        -1,
        (keys: ImageKeyPair[]) => {
          this.loading = false;
          this.loadedImages = keys;
        }
      );
    });
  }

  public setViewMode(mode: 'car' | 'plate') {
    this.viewMode.mode = mode;
  }

  // full screen button
  public openFullscreen(): void {
    if (!this.canOpenFullscreen()) return;
    this.dialog.open(LargeImageModalComponent, {
      data: { b64: this.loadedImages[this.sliderSelectedIndex()].image },
      panelClass: 'no-padding',
      maxWidth: '80vw',
      height: '80vh',
      maxHeight: '80vh',
    });
  }

  // setup swiper
  public swiperInit(_e: any): void {
    this.swiper = _e[0];
    this.swiper.on('slideChange', (event: any) => {
      var img = 'plates';
      if (event.activeIndex != 0) {
        var x = this.loadedImages[this.sliderSelectedIndex()];
        img = x.carName;
      }

      if (this.selectedImage == img) return;
      this.selectedImage = img;

      // update value based on slide
      setTimeout(() => {
        this.ref.detectChanges();
      }, 10);
    });
  }

  public imageDropdownChange(event: Event) {
    var index = 0;
    if (this.selectedImage != 'plates') {
      index = this.loadedImages.findIndex(
        (i) => i.carName == this.selectedImage
      );

      if (this.showPlatesInSlide) index++;
    }
    if (!this.swiperActive(this.swiper)) return;
    this.swiper.slideTo(index);
  }

  // Get index from siper
  public sliderSelectedIndex(): number {
    var index = this.swiper?.activeIndex;
    if (this.showPlatesInSlide) index -= 1; // we have inserted a slide at index 0 so offset index
    return index;
  }

  public canOpenFullscreen(): boolean {
    return this.sliderSelectedIndex() >= 0;
  }

  private swiperActive(_s: any): boolean {
    var result = true;
    if (_s == null || _s.destroyed == true) result = false;
    return result;
  }

  public compareFn(c1: string, c2: string): boolean {
    console.log(c1, c2);
    return c1 && c2 ? c1.toLowerCase() === c2.toLowerCase() : c1 === c2;
  }
}
