// ===== src/app/shared/models/ui.interfaces.ts =====
export interface MenuItem {
  label: string;
  path: string;
  icon?: string;
  isActive?: boolean;
  isExternal?: boolean;
}

export interface CarouselItem {
  id: string;
  title?: string;
  content: string;
  image?: string;
  order: number;
}

export interface ModalConfig {
  title?: string;
  content: string;
  showCloseButton?: boolean;
  closable?: boolean;
  maxWidth?: string;
  actions?: ModalAction[];
}

export interface ModalAction {
  label: string;
  action: () => void;
  type?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}

export interface LoadingState {
  isLoading: boolean;
  message?: string;
}

export interface NotificationConfig {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  position?: 'top' | 'bottom' | 'center';
  showCloseButton?: boolean;
}
