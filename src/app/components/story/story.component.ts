import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-story',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './story.component.html',
})
export class StoryComponent {
  viewportWidth = window.innerWidth;
  heroLogoSrc = 'assets/la.maison.creole.logo-v1.svg';
  houseLogoSrc = 'assets/maison-creole-house-logo.svg';

  facebookUrl = 'https://www.facebook.com/profile.php?id=61578734768093';
  instagramUrl = 'https://www.instagram.com/lamaisoncreole_newiberia/';
  twitterUrl = 'https://x.com/maisoncreole_ni';
  airbnbUrl = 'https://www.airbnb.com/rooms/1190666446396677771?s=67&unique_share_id=02c9b4b1-e143-40c4-a4e7-9e4a74d7a01e&source_impression_id=p3_1745289338_P3BAYmH4xU7sZb1t';

  @HostListener('window:resize')
  onResize() {
    this.viewportWidth = window.innerWidth;
  }

  get imperialClass(): string {
    if (this.viewportWidth <= 330) return 'imperial-xs';
    if (this.viewportWidth <= 432) return 'imperial-sm';
    if (this.viewportWidth <= 768) return 'imperial-md';
    if (this.viewportWidth <= 1083) return 'imperial-lg';
    if (this.viewportWidth <= 1102) return 'imperial-xl';
    return 'imperial-2xl';
  }

  get isMobile(): boolean {
    return this.viewportWidth <= 768;
  }
}
