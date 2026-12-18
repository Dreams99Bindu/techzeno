import { Component, OnInit, AfterViewInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { PortfolioCardComponent } from '../../shared/components/portfolio-card/portfolio-card.component';
import { TestimonialCardComponent } from '../../shared/components/testimonial-card/testimonial-card.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { ServicesService } from '../../services/services.service';
import { PortfolioService } from '../../services/portfolio.service';
import { TestimonialService } from '../../services/testimonial.service';
import { Service } from '../../models/service.model';
import { PortfolioProject } from '../../models/portfolio.model';
import { Testimonial } from '../../models/testimonial.model';
import { TRUSTED_CLIENTS } from '../../services/mock-data/mock-data';

interface StatItem {
  icon: string;
  target: number;
  displayValue: number;
  suffix: string;
  label: string;
}

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ServiceCardComponent,
    PortfolioCardComponent,
    TestimonialCardComponent,
    SectionHeaderComponent,
    ScrollRevealDirective
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('800ms 200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('staggerCards', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger('100ms', [
            animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('slideInLeft', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-50px)' }),
        animate('800ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ]),
    trigger('slideInRight', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(50px)' }),
        animate('800ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ])
  ]
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('statsSection') statsSection!: ElementRef<HTMLElement>;
  @ViewChild('timelineSection') timelineSection!: ElementRef<HTMLElement>;

  services: Service[] = [];
  portfolioProjects: PortfolioProject[] = [];
  testimonials: Testimonial[] = [];
  trustedClients = TRUSTED_CLIENTS;
  isLoading = true;
  visibleTimelineSteps = 0;

  trustIndicators = [
    { icon: '📊', label: '50+ Projects Delivered' },
    { icon: '⚡', label: 'Fast Delivery' },
    { icon: '🤝', label: 'Dedicated Support' },
    { icon: '💻', label: 'Custom Software Solutions' }
  ];

  successMetrics = [
    { icon: '🏆', value: '50+', label: 'Projects Completed' },
    { icon: '🏢', value: '12+', label: 'Industries Served' },
    { icon: '⏱', value: '<24h', label: 'Avg. Response Time' },
    { icon: '⭐', value: '4.9', label: 'Client Satisfaction' }
  ];

  stats: StatItem[] = [
    { icon: '📊', target: 50, displayValue: 0, suffix: '+', label: 'Projects Delivered' },
    { icon: '🤝', target: 30, displayValue: 0, suffix: '+', label: 'Happy Clients' },
    { icon: '⭐', target: 8, displayValue: 0, suffix: '+', label: 'Years Experience' }
  ];

  conversionCtas = [
    { title: 'Book a Free Consultation', description: 'Discuss your goals with our experts', link: '/contact', icon: '📅' },
    { title: 'Request a Demo', description: 'See how we build scalable solutions', link: '/portfolio', icon: '🖥' },
    { title: 'Get a Custom Quote', description: 'Tailored pricing for your project', link: '/pricing', icon: '💰' },
    { title: 'Schedule a Discovery Call', description: '30-minute strategy session', link: '/contact', icon: '📞' }
  ];

  private statsObserver?: IntersectionObserver;
  private timelineObserver?: IntersectionObserver;
  private animationFrameId?: number;

  whyChooseUs = [
    { icon: '🎯', title: 'Strategic Approach', description: 'We align our solutions with your business goals for maximum impact.' },
    { icon: '💡', title: 'Innovation First', description: 'Latest technologies and best practices in every project.' },
    { icon: '🤝', title: 'Client-Centric', description: 'Your success is our success. Dedicated support every step.' },
    { icon: '⚡', title: 'Fast Delivery', description: 'Quick turnaround without compromising quality.' }
  ];

  processSteps: ProcessStep[] = [
    { number: '01', title: 'Requirement Analysis', description: 'We understand your business, goals, and target audience.' },
    { number: '02', title: 'UI/UX Design', description: 'Create beautiful, user-friendly designs aligned with your brand.' },
    { number: '03', title: 'Development', description: 'Build robust, scalable solutions with modern technologies.' },
    { number: '04', title: 'Testing', description: 'Rigorous QA to ensure perfection across devices.' },
    { number: '05', title: 'Deployment', description: 'Launch with confidence on secure, optimized infrastructure.' },
    { number: '06', title: 'Support & Maintenance', description: 'Ongoing support to keep your solution performing.' }
  ];

  constructor(
    private servicesService: ServicesService,
    private portfolioService: PortfolioService,
    private testimonialService: TestimonialService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  ngAfterViewInit(): void {
    this.setupStatsAnimation();
    this.setupTimelineAnimation();
  }

  ngOnDestroy(): void {
    this.statsObserver?.disconnect();
    this.timelineObserver?.disconnect();
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  private loadData(): void {
    Promise.all([
      this.servicesService.getServices().toPromise(),
      this.portfolioService.getProjects().toPromise(),
      this.testimonialService.getTestimonials().toPromise()
    ]).then(([services, projects, testimonials]) => {
      this.services = services || [];
      this.portfolioProjects = (projects || []).slice(0, 6);
      this.testimonials = testimonials || [];
      this.isLoading = false;
    });
  }

  private setupStatsAnimation(): void {
    if (!this.statsSection?.nativeElement) return;

    this.statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animateStats();
            this.statsObserver?.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );

    this.statsObserver.observe(this.statsSection.nativeElement);
  }

  private setupTimelineAnimation(): void {
    if (!this.timelineSection?.nativeElement) return;

    this.timelineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animateTimeline();
            this.timelineObserver?.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    this.timelineObserver.observe(this.timelineSection.nativeElement);
  }

  private animateStats(): void {
    const duration = 2000;
    const startTime = performance.now();

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      this.stats = this.stats.map((stat) => ({
        ...stat,
        displayValue: Math.round(stat.target * eased)
      }));

      if (progress < 1) {
        this.animationFrameId = requestAnimationFrame(step);
      }
    };

    this.animationFrameId = requestAnimationFrame(step);
  }

  private animateTimeline(): void {
    const total = this.processSteps.length;
    let current = 0;

    const interval = setInterval(() => {
      current++;
      this.visibleTimelineSteps = current;
      if (current >= total) {
        clearInterval(interval);
      }
    }, 200);
  }

  isTimelineStepVisible(index: number): boolean {
    return index < this.visibleTimelineSteps;
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  isLastStep(step: ProcessStep): boolean {
    return this.processSteps[this.processSteps.length - 1] === step;
  }
}
