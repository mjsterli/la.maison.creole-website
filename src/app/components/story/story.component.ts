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
    const baseClass =
      "block font-['Imperial_Script',cursive] font-normal leading-[0.84] text-white [text-shadow:0_10px_30px_rgba(0,0,0,0.2)] [text-wrap:balance]";

    if (this.viewportWidth <= 330) return `${baseClass} text-[3rem]`;
    if (this.viewportWidth <= 432) return `${baseClass} text-[3.7rem]`;
    if (this.viewportWidth <= 768) return `${baseClass} text-[5.6rem]`;
    if (this.viewportWidth <= 1083) return `${baseClass} text-[7rem]`;
    if (this.viewportWidth <= 1102) return `${baseClass} text-[7.3rem]`;
    return `${baseClass} text-[9.4rem]`;
  }

  get isMobile(): boolean {
    return this.viewportWidth <= 768;
  }
}
