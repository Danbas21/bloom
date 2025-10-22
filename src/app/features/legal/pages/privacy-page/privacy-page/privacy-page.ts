



import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationComponent } from '@shared/components';
import { ScrollRevealDirective } from '@shared/directives';

@Component({
  selector: 'bloom-privacy-page',
  standalone: true,
  imports: [CommonModule, NavigationComponent, ScrollRevealDirective],
  templateUrl: './privacy-page.html',
  styleUrls: ['./privacy-page.css']
})
export class PrivacyPage {

  
}