import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';
import { PortfolioCardComponent } from '../../shared/components/portfolio-card/portfolio-card.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { PortfolioService } from '../../services/portfolio.service';
import { PortfolioProject } from '../../models/portfolio.model';
import { PORTFOLIO_CATEGORIES } from '../../services/mock-data/mock-data';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, RouterLink, PortfolioCardComponent, SectionHeaderComponent],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss'],
  animations: [
    trigger('staggerCards', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger('80ms', [
            animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('800ms 200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class PortfolioComponent implements OnInit {
  projects: PortfolioProject[] = [];
  filteredProjects: PortfolioProject[] = [];
  categories = PORTFOLIO_CATEGORIES;
  activeCategory = 'All';
  isLoading = true;

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit(): void {
    this.portfolioService.getProjects().subscribe(projects => {
      this.projects = projects;
      this.filteredProjects = projects;
      this.isLoading = false;
    });
  }

  filterByCategory(category: string): void {
    this.activeCategory = category;
    if (category === 'All') {
      this.filteredProjects = [...this.projects];
    } else {
      this.filteredProjects = this.projects.filter(p => p.category === category);
    }
  }
}
