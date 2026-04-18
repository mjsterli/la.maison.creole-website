import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import navbarSections from '../../data/navbar-sections.json';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nav-bar.component.html',
})
export class NavBarComponent implements OnInit {
  sections = navbarSections.sections;
  mobileMenuOpen = false;
  viewportWidth = window.innerWidth;
  logoSrc = 'assets/maison-creole-house-logo.svg';

  airbnbUrl = 'https://www.airbnb.com/rooms/1190666446396677771?s=67&unique_share_id=02c9b4b1-e143-40c4-a4e7-9e4a74d7a01e&source_impression_id=p3_1745289338_P3BAYmH4xU7sZb1t';

  @HostListener('window:resize')
  onResize() {
    this.viewportWidth = window.innerWidth;
    if (!this.isMobile) {
      this.closeMenu();
    }
  }

  @HostListener('window:scroll')
  onScroll() {
    this.updateActiveLink();
  }

  get numMenuItemsToShow(): number {
    if (this.viewportWidth <= 391) return 0;
    if (this.viewportWidth <= 484) return 1;
    if (this.viewportWidth <= 665) return 2;
    if (this.viewportWidth <= 975) return 3;
    return -1;
  }

  get isMobile(): boolean {
    return this.numMenuItemsToShow !== -1;
  }

  get visibleSections() {
    return this.numMenuItemsToShow === -1
      ? this.sections
      : this.sections.slice(0, this.numMenuItemsToShow);
  }

  ngOnInit() {
    this.updateActiveLink();
  }

  updateActiveLink() {
    const sections = document.querySelectorAll('section');
    const links = document.querySelectorAll('.nav-link');
    let currentSection = '';

    sections.forEach((section) => {
      const sectionTop = (section as HTMLElement).offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - sectionHeight / 3) {
        currentSection = section.getAttribute('id') || '';
      }
    });

    links.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  toggleMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMenu() {
    this.mobileMenuOpen = false;
  }
}
