import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-floating-actions',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './floating-actions.component.html',
  styleUrls: ['./floating-actions.component.scss']
})
export class FloatingActionsComponent implements OnInit {
  showBackToTop = false;
  showLeadModal = false;
  whatsappUrl = 'https://wa.me/916374923414?text=Hi%20Techzeno%2C%20I%27d%20like%20to%20discuss%20a%20project';

  ngOnInit(): void {
    this.onScroll();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.showBackToTop = window.scrollY > 400;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  openLeadModal(): void {
    this.showLeadModal = true;
    document.body.classList.add('no-scroll');
  }

  closeLeadModal(): void {
    this.showLeadModal = false;
    document.body.classList.remove('no-scroll');
  }
}
