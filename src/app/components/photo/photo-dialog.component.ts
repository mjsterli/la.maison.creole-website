import { Component, EventEmitter, HostListener, Input, OnChanges, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImageInfo } from './photo.component';

@Component({
  selector: 'app-photo-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photo-dialog.component.html',
})
export class PhotoDialogComponent implements OnChanges {
  @Input() images: ImageInfo[] = [];
  @Input() currentImage!: ImageInfo;
  @Input() path = '';
  @Output() closed = new EventEmitter<void>();

  displayImage!: ImageInfo;

  ngOnChanges() {
    this.displayImage = this.currentImage;
  }

  close() {
    this.closed.emit();
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.close();
  }

  @HostListener('document:keydown.arrowleft')
  onArrowLeft() {
    this.navigate(false);
  }

  @HostListener('document:keydown.arrowright')
  onArrowRight() {
    this.navigate(true);
  }

  navigate(forward: boolean) {
    const index = this.images.findIndex(i => i.filename === this.displayImage.filename);
    let next: number;
    if (forward) {
      next = index === this.images.length - 1 ? 0 : index + 1;
    } else {
      next = index === 0 ? this.images.length - 1 : index - 1;
    }
    this.displayImage = this.images[next];
  }
}
