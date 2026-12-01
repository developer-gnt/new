import { useSyncExternalStore } from 'react';
import { notificationsService } from '@/features/admin/notifications/services/notificationsService';

export interface MemberNotice {
  id: string;
  category: 'MEMBERSHIP' | 'EVENT' | 'RECEIPT' | 'BULLETIN' | 'SUPPORT';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority: 'HIGH' | 'NORMAL' | 'URGENT';
  actionPath?: string;
  actionLabel?: string;
}

const STORAGE_KEY = 'hrsjm_member_notifications_v2';

export const DEFAULT_MEMBER_NOTICES: MemberNotice[] = [];

interface MemberNotificationsState {
  notices: MemberNotice[];
  unreadCount: number;
}

class MemberNotificationsStore {
  private state: MemberNotificationsState;
  private listeners: Set<() => void> = new Set();
  private hasSynced = false;

  constructor() {
    const loaded = this.loadPersistedNotices();
    this.state = {
      notices: loaded,
      unreadCount: loaded.filter((n) => !n.isRead).length,
    };
  }

  private loadPersistedNotices(): MemberNotice[] {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      }
    } catch {
      // LocalStorage error fallback
    }
    return [...DEFAULT_MEMBER_NOTICES];
  }

  private persist(): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.notices));
      }
    } catch {
      // Ignore localStorage errors
    }
  }

  public subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  public getSnapshot = (): MemberNotificationsState => {
    return this.state;
  };

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }

  public async syncWithBackend(): Promise<void> {
    if (this.hasSynced) return;
    this.hasSynced = true;
    try {
      const liveItems = await notificationsService.fetchMyNotifications();
      if (Array.isArray(liveItems)) {
        const mappedLive: MemberNotice[] = liveItems.map((item) => ({
          id: item.recipient_id || item.notification.id,
          category: (item.notification.category?.toUpperCase() as any) || 'BULLETIN',
          title: item.notification.title,
          message: item.notification.body,
          timestamp: item.created_at
            ? new Date(item.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
            : 'Recent',
          isRead: Boolean(item.is_read),
          priority: (item.notification.priority as any) || 'NORMAL',
          actionPath: item.notification.deepLinkUrl || '/member/dashboard',
          actionLabel: item.notification.actionLabel || 'View Details',
        }));

        this.state = {
          notices: mappedLive,
          unreadCount: mappedLive.filter((n) => !n.isRead).length,
        };
        this.persist();
        this.notify();
      }
    } catch {
      // Keep local state
    }
  }

  public markAllAsRead = async (): Promise<void> => {
    const updated = this.state.notices.map((n) => ({ ...n, isRead: true }));
    this.state = {
      notices: updated,
      unreadCount: 0,
    };
    this.persist();
    this.notify();

    try {
      await notificationsService.markAllReadApi();
    } catch {
      // local mark all as read succeeded
    }
  };

  public markSingleAsRead = async (id: string): Promise<void> => {
    const notice = this.state.notices.find((n) => n.id === id);
    if (!notice || notice.isRead) return;

    const updated = this.state.notices.map((n) =>
      n.id === id ? { ...n, isRead: true } : n
    );
    this.state = {
      notices: updated,
      unreadCount: updated.filter((n) => !n.isRead).length,
    };
    this.persist();
    this.notify();

    try {
      await notificationsService.markReadApi(id);
    } catch {
      // local mark read succeeded
    }
  };

  public deleteNotice = (id: string): void => {
    const updated = this.state.notices.filter((n) => n.id !== id);
    this.state = {
      notices: updated,
      unreadCount: updated.filter((n) => !n.isRead).length,
    };
    this.persist();
    this.notify();
  };

  public clearAllNotices = (): void => {
    this.state = {
      notices: [],
      unreadCount: 0,
    };
    this.persist();
    this.notify();

    try {
      notificationsService.markAllReadApi();
    } catch {
      // ignore
    }
  };
}

export const memberNotificationsStore = new MemberNotificationsStore();

export function useMemberNotifications() {
  const state = useSyncExternalStore(
    memberNotificationsStore.subscribe,
    memberNotificationsStore.getSnapshot,
    memberNotificationsStore.getSnapshot
  );

  return {
    notices: state.notices,
    unreadCount: state.unreadCount,
    markAllAsRead: memberNotificationsStore.markAllAsRead,
    markSingleAsRead: memberNotificationsStore.markSingleAsRead,
    deleteNotice: memberNotificationsStore.deleteNotice,
    clearAllNotices: memberNotificationsStore.clearAllNotices,
    syncWithBackend: () => memberNotificationsStore.syncWithBackend(),
  };
}

export function useMemberUnreadCount(): number {
  const state = useSyncExternalStore(
    memberNotificationsStore.subscribe,
    memberNotificationsStore.getSnapshot,
    memberNotificationsStore.getSnapshot
  );
  return state.unreadCount;
}

