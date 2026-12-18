import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Contact', path: '/contact' }
  ];

  companyLinks = [
    { label: 'About Us', path: '/about' },
    { label: 'Our Process', path: '/services' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Get a Quote', path: '/contact' }
  ];

  services = [
    'Web Development',
    'E-Commerce Solutions',
    'Angular Development',
    'Custom Applications',
    'SEO Optimization'
  ];

  socials = [
    { icon: '🔗', label: 'LinkedIn', url: 'https://linkedin.com' },
    { icon: '𝕏', label: 'Twitter', url: 'https://twitter.com' },
    { icon: '🐙', label: 'GitHub', url: 'https://github.com' },
    { icon: '📘', label: 'Facebook', url: 'https://facebook.com' }
  ];
}
