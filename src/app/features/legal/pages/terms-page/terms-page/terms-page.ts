import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationComponent } from '@shared/components';
import { ScrollRevealDirective } from '@shared/directives';

@Component({
  selector: 'bloom-terms-page',
  standalone: true,
  imports: [CommonModule, NavigationComponent, ScrollRevealDirective],
  templateUrl: './terms-page.html',
  styleUrl: './terms-page.css'
})
export class TermsPage {

}
