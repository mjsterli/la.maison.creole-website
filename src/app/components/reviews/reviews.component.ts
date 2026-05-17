import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import navbarSections from '../../data/navbar-sections.json';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reviews.component.html',
})
export class ReviewsComponent implements AfterViewInit, OnDestroy {
  private static readonly platformScriptSelector =
    'script[data-elfsight-platform="guest-reviews"]';
  private static readonly platformScriptSrc = 'https://static.elfsight.com/platform/platform.js';

  section = navbarSections.sections.find(s => s.key === 'reviews')!;
  logoSrc = 'assets/la.maison.creole.logo-v1.svg';
  airbnbUrl =
    'https://www.airbnb.com/rooms/1190666446396677771?s=67&unique_share_id=02c9b4b1-e143-40c4-a4e7-9e4a74d7a01e&source_impression_id=p3_1745289338_P3BAYmH4xU7sZb1t';
  widgetReady = false;

  @ViewChild('widgetHost') widgetHost?: ElementRef<HTMLDivElement>;

  private widgetObserver?: MutationObserver;

  ngAfterViewInit() {
    this.observeWidget();
    this.reloadPlatformScript();
  }

  ngOnDestroy() {
    this.widgetObserver?.disconnect();
  }

  private observeWidget() {
    const host = this.widgetHost?.nativeElement;
    if (!host) {
      return;
    }

    const updateReadyState = () => {
      this.widgetReady = host.childElementCount > 0 || host.innerHTML.trim().length > 0;
    };

    updateReadyState();

    this.widgetObserver = new MutationObserver(() => updateReadyState());
    this.widgetObserver.observe(host, { childList: true, subtree: true });
  }

  private reloadPlatformScript() {
    document
      .querySelectorAll<HTMLScriptElement>(ReviewsComponent.platformScriptSelector)
      .forEach((script) => script.remove());

    const script = document.createElement('script');
    script.src = ReviewsComponent.platformScriptSrc;
    script.async = true;
    script.defer = true;
    script.setAttribute('data-use-service-core', '');
    script.setAttribute('data-elfsight-platform', 'guest-reviews');
    document.body.appendChild(script);
  }
}
