import { Component } from '@angular/core';
import navbarSections from '../../data/navbar-sections.json';

@Component({
  selector: 'app-floor-plan',
  standalone: true,
  templateUrl: './floor-plan.component.html',
})
export class FloorPlanComponent {
  section = navbarSections.sections.find(s => s.key === 'floorplan')!;
  logoSrc = 'assets/la.maison.creole.logo-v1.svg';
  floorPlanSrc = '/assets/photos/floor-plan.jpg';
}
