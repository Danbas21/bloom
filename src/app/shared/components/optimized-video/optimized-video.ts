import { Component, Input, Output, EventEmitter, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { NgClass, NgIf } from '@angular/common';

export interface VideoConfig {

  src: string;
  poster?: string;
  width?: number;
  height?: number;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  preload?: 'auto' | 'metadata' | 'none';
  playsinline?: boolean;
  fallbackText?: string;
  cssClass?: string;
}


export interface VideoState {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  isLoading: boolean;
  hasError: boolean;
}

@Component({
selector: 'app-optimized-video',
  standalone: true,
  imports: [NgClass],
  templateUrl: './optimized-video.html',
  styleUrl: './optimized-video.css',
})
export class OptimizedVideo implements OnInit, AfterViewInit {

Math = Math;
[x: string]: any;
  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;

  @Input() config!: VideoConfig;
  @Input() soundEnabled: boolean = true;
  @Input() volumeAdjustable: boolean = true;
  @Input() customControls: boolean = false;
  @Input() responsive: boolean = true;
  @Input() rounded: boolean = false;
  @Input() shadow: boolean = false;
  @Input() showVolumeSlider: boolean = true;
  @Input() showFullscreenBtn: boolean = true;

  @Output() stateChange = new EventEmitter<VideoState>();
  @Output() plays = new EventEmitter<void>();
  @Output() pauses= new EventEmitter<void>();
  @Output() ended = new EventEmitter<void>();
  @Output() error = new EventEmitter<Event>();

  videoState: VideoState = {
    isPlaying: false,
    isMuted: false,
    volume: 1,
    currentTime: 0,
    duration: 0,
    isLoading: true,
    hasError: false
  };

  currentMuted: boolean = false;
  controlsVisible: boolean = true;
  containerClass: string = '';

  get showCustomControls(): boolean {
    return this.customControls;
  }

  get showNativeControls(): boolean {
    return !!this.config.controls && !this.customControls;
  }

  ngOnInit() {
    if (!this.config) {
      throw new Error('La configuración de video es requerida');
    }

    // Configurar estado inicial
    this.currentMuted = !this.soundEnabled || this.config.muted || false;
    this.videoState.isMuted = this.currentMuted;
    
    this.setContainerClass();
  }

  ngAfterViewInit() {
    const video = this.videoElement.nativeElement;
    
    // Configurar volumen inicial
    if (this.volumeAdjustable) {
      video.volume = this.soundEnabled ? 1 : 0;
      this.videoState.volume = video.volume;
    }

    // Auto-hide controls
    if (this.customControls) {
      this.setupControlsAutoHide();
    }
  }

  private setContainerClass() {
    const classes: string[] = [];
    
    if (this.responsive) classes.push('responsive');
    if (this.rounded) classes.push('rounded');
    if (this.shadow) classes.push('shadow');
    if (this.config.width && this.config.height) classes.push('fill');
    
    this.containerClass = classes.join(' ');
  }

  private setupControlsAutoHide() {
    const container = this.videoElement.nativeElement.parentElement;
    let hideTimeout: any;

    const showControls = () => {
      this.controlsVisible = true;
      clearTimeout(hideTimeout);
      hideTimeout = setTimeout(() => {
        if (this.videoState.isPlaying) {
          this.controlsVisible = false;
        }
      }, 3000);
    };

    const hideControls = () => {
      if (this.videoState.isPlaying) {
        this.controlsVisible = false;
      }
    };

    container?.addEventListener('mouseenter', showControls);
    container?.addEventListener('mousemove', showControls);
    container?.addEventListener('mouseleave', hideControls);
  }

  // Event handlers
  onLoadStart() {
    this.videoState.isLoading = true;
    this.videoState.hasError = false;
    this.emitStateChange();
  }

  onLoadedMetadata() {
    const video = this.videoElement.nativeElement;
    this.videoState.duration = video.duration;
    this.emitStateChange();
  }

  onCanPlay() {
    this.videoState.isLoading = false;
    this.emitStateChange();
  }

  onPlay() {
    this.videoState.isPlaying = true;
    this.plays.emit();
    this.emitStateChange();
  }

  onPause() {
    this.videoState.isPlaying = false;
    this.pauses.emit();
    this.emitStateChange();
  }

  onEnded() {
    this.videoState.isPlaying = false;
    this.ended.emit();
    this.emitStateChange();
  }

  onError(event: Event) {
    this.videoState.hasError = true;
    this.videoState.isLoading = false;
    this.error.emit(event);
    this.emitStateChange();
  }

  onTimeUpdate() {
    const video = this.videoElement.nativeElement;
    this.videoState.currentTime = video.currentTime;
    this.emitStateChange();
  }

  onVolumeChange(event?: Event) {
    const video = this.videoElement.nativeElement;
    
    if (event && event.target) {
      const input = event.target as HTMLInputElement;
      const newVolume = parseFloat(input.value);
      video.volume = newVolume;
      this.videoState.isMuted = newVolume === 0;
    }
    
    this.videoState.volume = video.volume;
    this.videoState.isMuted = video.muted || video.volume === 0;
    this.emitStateChange();
  }

  // Control methods
  togglePlayPause() {
    const video = this.videoElement.nativeElement;
    if (this.videoState.isPlaying) {
      video.pause();
    } else {
      video.play();
    }
  }

  toggleMute() {
    if (!this.volumeAdjustable) return;
    
    const video = this.videoElement.nativeElement;
    if (this.videoState.isMuted || this.videoState.volume === 0) {
      video.volume = 1;
      video.muted = false;
      this.currentMuted = false;
    } else {
      video.volume = 0;
      video.muted = true;
      this.currentMuted = true;
    }
  }

  onSeek(event: Event) {
    const input = event.target as HTMLInputElement;
    const video = this.videoElement.nativeElement;
    video.currentTime = parseFloat(input.value);
  }

  toggleFullscreen() {
    const container = this.videoElement.nativeElement.parentElement;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      container?.requestFullscreen();
    }
  }

  retryLoad() {
    const video = this.videoElement.nativeElement;
    this.videoState.hasError = false;
    this.videoState.isLoading = true;
    video.load();
  }

  // Utility methods
  formatTime(seconds: number): string {
    if (!seconds || isNaN(seconds)) return '00:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  private emitStateChange() {
    this.stateChange.emit({ ...this.videoState });
  }

  // Public API methods
  play() {
    return this.videoElement.nativeElement.play();
  }

  pause() {
    this.videoElement.nativeElement.pause();
  }

  setVolume(volume: number) {
    if (!this.volumeAdjustable) return;
    this.videoElement.nativeElement.volume = Math.max(0, Math.min(1, volume));
  }

  mute() {
    if (!this.volumeAdjustable) return;
    this.videoElement.nativeElement.muted = true;
    this.currentMuted = true;
  }

  unmute() {
    if (!this.volumeAdjustable) return;
    this.videoElement.nativeElement.muted = false;
    this.currentMuted = false;
  }

  seek(time: number) {
    this.videoElement.nativeElement.currentTime = time;
  }
}