import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import attractionData from '../../data/attractions.json';
import navbarSections from '../../data/navbar-sections.json';

@Component({
  selector: 'app-things-to-do',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './things-to-do.component.html',
})
export class ThingsToDoComponent implements AfterViewInit, OnDestroy {
  attractions = attractionData.attractions;
  section = navbarSections.sections.find(s => s.key === 'thingstodo')!;
  logoSrc = 'assets/la.maison.creole.logo-v1.svg';
  tripAdvisorUrl = 'https://www.tripadvisor.com/Attractions-g40337-Activities-New_Iberia_Louisiana.html';

  viewportWidth = window.innerWidth;
  @ViewChildren('desktopPanel') panelRefs!: QueryList<ElementRef<HTMLElement>>;

  private timeoutIds: number[] = [];
  private cleanupFns: Array<() => void> = [];
  private panelChangesSubscription?: Subscription;

  @HostListener('window:resize')
  onResize() {
    this.viewportWidth = window.innerWidth;
    queueMicrotask(() => this.setupDesktopPanels());
  }

  get isMobile(): boolean {
    return this.viewportWidth <= 570;
  }

  get numToShow(): number {
    return this.viewportWidth <= 768 ? 3 : 5;
  }

  get visibleAttractions() {
    return this.isMobile ? this.attractions : this.attractions.slice(0, this.numToShow);
  }

  ngAfterViewInit() {
    this.panelChangesSubscription = this.panelRefs.changes.subscribe(() => this.setupDesktopPanels());
    this.setupDesktopPanels();
  }

  ngOnDestroy() {
    this.panelChangesSubscription?.unsubscribe();
    this.clearDesktopBehavior();
  }

  private setupDesktopPanels() {
    this.clearDesktopBehavior();
    if (this.isMobile) {
      return;
    }

    const panels = this.panelRefs?.toArray().map((panelRef) => panelRef.nativeElement) ?? [];
    if (!panels.length) {
      return;
    }

    this.resetPanels(panels);
    this.timeoutIds.push(window.setTimeout(() => this.startCarousel(panels), 5000));
  }

  private startCarousel(panels: HTMLElement[]) {
    let index = 0;

    const selectNextPanel = () => {
      index = (index + 1) % panels.length;
      this.activateAttractionTransition(panels[index], panels);

      if (index === 0) {
        this.activateOnClick(panels);
        return;
      }

      this.timeoutIds.push(window.setTimeout(selectNextPanel, 5000));
    };

    selectNextPanel();
  }

  private activateAttractionTransition(nextPanel: HTMLElement, panels: HTMLElement[]) {
    const activePanel = panels.find((panel) => panel.classList.contains('active') && panel.classList.contains('display'));

    if (activePanel) {
      const removeHandler = () => {
        activePanel.classList.remove('active');
        activePanel.querySelector('[data-panel-overlay]')?.classList.remove('active');
        activePanel.removeEventListener('transitionend', removeHandler);
      };

      activePanel.addEventListener('transitionend', removeHandler);
      this.cleanupFns.push(() => activePanel.removeEventListener('transitionend', removeHandler));

      activePanel.classList.remove('display');
      activePanel.classList.add('clickable');
    }

    this.timeoutIds.push(
      window.setTimeout(() => {
        const addHandler = () => {
          nextPanel.classList.add('display');
          nextPanel.removeEventListener('transitionend', addHandler);
        };

        nextPanel.addEventListener('transitionend', addHandler);
        this.cleanupFns.push(() => nextPanel.removeEventListener('transitionend', addHandler));

        nextPanel.classList.remove('clickable');
        nextPanel.classList.add('active');
        nextPanel.querySelector('[data-panel-overlay]')?.classList.add('active');
      }, 1300),
    );
  }

  private activateOnClick(panels: HTMLElement[]) {
    panels.forEach((panel) => {
      panel.classList.add('clickable');

      const clickHandler = () => this.activateAttractionTransition(panel, panels);
      panel.addEventListener('click', clickHandler);
      this.cleanupFns.push(() => panel.removeEventListener('click', clickHandler));
    });
  }

  private resetPanels(panels: HTMLElement[]) {
    panels.forEach((panel, index) => {
      const overlay = panel.querySelector('[data-panel-overlay]');
      panel.classList.remove('active', 'display', 'clickable');
      overlay?.classList.remove('active');

      if (index === 0) {
        panel.classList.add('active', 'display');
        overlay?.classList.add('active');
      }
    });
  }

  private clearDesktopBehavior() {
    this.timeoutIds.forEach((timeoutId) => window.clearTimeout(timeoutId));
    this.cleanupFns.forEach((cleanup) => cleanup());
    this.timeoutIds = [];
    this.cleanupFns = [];
  }
}
