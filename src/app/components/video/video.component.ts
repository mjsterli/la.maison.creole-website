import { Component } from '@angular/core';
import { SafePipe } from '../../safe.pipe';
import navbarSections from '../../data/navbar-sections.json';

@Component({
  selector: 'app-video',
  standalone: true,
  imports: [SafePipe],
  templateUrl: './video.component.html',
})
export class VideoComponent {
  videoId = 'wfWeeJVVuX0';
  section = navbarSections.sections.find(s => s.key === 'video')!;
  logoSrc = 'assets/la.maison.creole.logo-v1.svg';
}
