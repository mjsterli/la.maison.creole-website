import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotoDialogComponent } from './photo-dialog.component';
import imageInfo from '../../data/image-info.json';
import navbarSections from '../../data/navbar-sections.json';

export interface ImageInfo {
  location: string;
  description: string;
  filename: string;
}

@Component({
  selector: 'app-photo',
  standalone: true,
  imports: [CommonModule, PhotoDialogComponent],
  templateUrl: './photo.component.html',
})
export class PhotoComponent {
  images: ImageInfo[] = imageInfo.images;
  section = navbarSections.sections.find(s => s.key === 'gallery')!;
  logoSrc = 'assets/la.maison.creole.logo-v1.svg';
  path = '/assets/photos/';
  viewportWidth = window.innerWidth;
  loadedImages = new Set<string>();

  dialogOpen = false;
  selectedImage: ImageInfo = this.images[0];

  @HostListener('window:resize')
  onResize() {
    this.viewportWidth = window.innerWidth;
  }

  get gridCols(): number {
    if (this.viewportWidth <= 432) return 1;
    if (this.viewportWidth <= 764) return 2;
    if (this.viewportWidth <= 1080) return 3;
    return 4;
  }

  get gridClass(): string {
    return `photo-grid photo-grid-${this.gridCols}`;
  }

  openDialog(image: ImageInfo) {
    this.selectedImage = image;
    this.dialogOpen = true;
  }

  imageLoaded(filename: string) {
    this.loadedImages.add(filename);
  }

  isLoaded(filename: string) {
    return this.loadedImages.has(filename);
  }

  closeDialog() {
    this.dialogOpen = false;
  }
}
