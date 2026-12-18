import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';
import { PricingComponent } from './pages/pricing/pricing.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    data: {
      title: 'Techzeno Solutions — Web Development Agency',
      description: 'Custom web applications, e-commerce platforms, and enterprise software. 50+ projects delivered with fast turnaround and dedicated support.'
    }
  },
  {
    path: 'about',
    component: AboutComponent,
    data: {
      title: 'About Us — Techzeno Solutions',
      description: 'Meet the Techzeno team. 8+ years of expertise in Angular, Node.js, and enterprise software development.'
    }
  },
  {
    path: 'services',
    component: ServicesComponent,
    data: {
      title: 'Services — Techzeno Solutions',
      description: 'Web development, Angular apps, e-commerce, Node.js backends, SEO, and ongoing maintenance services.'
    }
  },
  {
    path: 'portfolio',
    component: PortfolioComponent,
    data: {
      title: 'Portfolio — Techzeno Solutions',
      description: 'Explore our web apps, mobile apps, CRM, ERP, and AI projects with measurable business outcomes.'
    }
  },
  {
    path: 'pricing',
    component: PricingComponent,
    data: {
      title: 'Pricing — Techzeno Solutions',
      description: 'Transparent pricing plans from ₹10,000. Compare features and find the right package for your business.'
    }
  },
  {
    path: 'contact',
    component: ContactComponent,
    data: {
      title: 'Contact Us — Techzeno Solutions',
      description: 'Get in touch for a free consultation. We typically reply within 1 business day.'
    }
  },
  {
    path: '**',
    redirectTo: ''
  }
];
