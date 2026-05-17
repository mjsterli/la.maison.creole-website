import { Component, HostListener, OnInit } from '@angular/core';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { StoryComponent } from './components/story/story.component';
import { VideoComponent } from './components/video/video.component';
import { PhotoComponent } from './components/photo/photo.component';
import { FloorPlanComponent } from './components/floor-plan/floor-plan.component';
import { ThingsToDoComponent } from './components/things-to-do/things-to-do.component';
import { ReviewsComponent } from './components/reviews/reviews.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavBarComponent,
    StoryComponent,
    VideoComponent,
    PhotoComponent,
    FloorPlanComponent,
    ThingsToDoComponent,
    ReviewsComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  ngOnInit() {
    this.updateScrollPadding();
  }

  @HostListener('window:resize')
  onResize() {
    this.updateScrollPadding();
  }

  private updateScrollPadding() {
    const navbarHeight = window.innerWidth <= 599 ? 56 : 64;
    document.documentElement.style.scrollPaddingTop = `${navbarHeight}px`;
  }
}
