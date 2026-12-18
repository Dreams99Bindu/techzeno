import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet, NavigationEnd, Router, NavigationStart, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { FloatingActionsComponent } from './components/floating-actions/floating-actions.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, FooterComponent, FloatingActionsComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  isLoading = false;
  private routerSub?: Subscription;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private titleService: Title,
    private metaService: Meta
  ) {}

  ngOnInit(): void {
    this.setDefaultMeta();
    this.injectStructuredData();

    this.router.events
      .pipe(filter(event => event instanceof NavigationStart))
      .subscribe(() => {
        this.isLoading = true;
        window.scrollTo(0, 0);
      });

    this.routerSub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.isLoading = false;
        this.updatePageMeta();
      });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  private setDefaultMeta(): void {
    this.metaService.updateTag({
      name: 'description',
      content: 'Techzeno Solutions — custom web applications, e-commerce platforms, and enterprise software. 50+ projects delivered with dedicated support.'
    });
    this.metaService.updateTag({
      name: 'keywords',
      content: 'web development, Angular, React, Node.js, enterprise software, digital agency, Techzeno'
    });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:site_name', content: 'Techzeno Solutions' });
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
  }

  private updatePageMeta(): void {
    let route = this.activatedRoute.firstChild;
    while (route?.firstChild) {
      route = route.firstChild;
    }

    const data = route?.snapshot.data;
    if (data?.['title']) {
      this.titleService.setTitle(data['title']);
    }
    if (data?.['description']) {
      this.metaService.updateTag({ name: 'description', content: data['description'] });
      this.metaService.updateTag({ property: 'og:title', content: data['title'] });
      this.metaService.updateTag({ property: 'og:description', content: data['description'] });
    }

    const url = `https://www.techzenosolutions.com${this.router.url === '/' ? '' : this.router.url}`;
    this.metaService.updateTag({ property: 'og:url', content: url });

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }

  private injectStructuredData(): void {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Techzeno Solutions',
      url: 'https://www.techzenosolutions.com',
      logo: 'https://www.techzenosolutions.com/favicon.ico',
      description: 'Premium web development agency building custom software solutions.',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-63749-23414',
        contactType: 'customer service',
        email: 'info@techzenosolutions.com',
        availableLanguage: 'English'
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '07, PN Nagar, JJ Nagar Road, Kuniyamuthur',
        addressLocality: 'Coimbatore',
        postalCode: '641008',
        addressCountry: 'IN'
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '30'
      },
      sameAs: [
        'https://linkedin.com',
        'https://twitter.com',
        'https://github.com'
      ]
    });
    document.head.appendChild(script);
  }
}
