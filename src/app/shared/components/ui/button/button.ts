import { Component, Input, Output, EventEmitter, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'bloom-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.html',
  styleUrl: './button.css'
})
export class ButtonComponent {
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() variant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;
  @Input() fullWidth: boolean = false;
  @Input() icon: string = '';
  @Input() buttonText: string = '';
  @Input() subtitle: string = '';
  @Input() href: string = '';

  @Output() clicked = new EventEmitter<void>();

  get buttonClasses(): string {
    return [
      'btn',
      `btn-${this.variant}`,
      this.size !== 'md' ? `btn-${this.size}` : '',
      this.fullWidth ? 'btn-full' : ''
    ].filter(Boolean).join(' ');
  }

  get iconClasses(): string {
    return this.icon;
  }

  handleClick(): void {
    if (!this.disabled && !this.loading) {
      this.clicked.emit();
    }
  }

  get isLink(): boolean {
    return !!this.href;
    
  }
}
