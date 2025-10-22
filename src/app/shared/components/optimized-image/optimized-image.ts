import { Component, Input, OnInit } from '@angular/core';
import { NgOptimizedImage, NgClass } from '@angular/common';

export interface ImageConfig {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  cover?: boolean;
  placeholder?: string;
  loading?: 'lazy' | 'eager';
  cssClass?: string;
  fallbackSrc?: string;
}

@Component({
  selector: 'app-optimized-image',
  imports: [NgOptimizedImage, NgClass],
  templateUrl: './optimized-image.html',
  styleUrl: './optimized-image.css'
})
export class OptimizedImage
implements OnInit {
  @Input() config!: ImageConfig;
  @Input() responsive: boolean = true;
  @Input() rounded: boolean = false;
  @Input() shadow: boolean = false;

  currentSrc: string = '';
  isLoading: boolean = true;
  hasError: boolean = false;
  containerClass: string = '';

  ngOnInit() {
    if (!this.config) {
      throw new Error('La configuración de imagen es requerida');
    }

    this.currentSrc = this.config.src;
    this.setContainerClass();
  }

  private setContainerClass() {
    const classes: string[] = [];
    
    if (this.config.cover) classes.push('cover');
    if (this.responsive) classes.push('responsive');
    if (this.rounded) classes.push('rounded');
    if (this.shadow) classes.push('shadow');
    if (this.isLoading) classes.push('loading');
    if (this.hasError) classes.push('error');
    
    this.containerClass = classes.join(' ');
  }

  onImageLoad() {
    this.isLoading = false;
    this.hasError = false;
    this.setContainerClass();
  }

  onImageError() {
    this.hasError = true;
    this.isLoading = false;
    
    if (this.config.fallbackSrc && this.currentSrc !== this.config.fallbackSrc) {
      this.currentSrc = this.config.fallbackSrc;
      return;
    }
    
    this.setContainerClass();
  }
}
