/**
 * Profile & ID Card Store for HRSJM Web Application.
 * Safe concurrent React 19 store using useSyncExternalStore.
 */

import { useSyncExternalStore } from 'react';
import type { AdminDetailsInput, AdminProfile, ChangePasswordInput, PersonalInfoInput } from '../types/profile.types';
import { profileService } from '../services/profileService';

interface ProfileState {
  profile: AdminProfile;
  stagedMessage: string | null;
}

class ProfileStore {
  private state: ProfileState;
  private listeners = new Set<() => void>();

  constructor() {
    this.state = {
      profile: profileService.getProfile(),
      stagedMessage: null,
    };
  }

  public subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  public getSnapshot = (): ProfileState => {
    return this.state;
  };

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }

  public getProfile(): AdminProfile {
    return this.state.profile;
  }

  public updatePersonalInfo = async (input: PersonalInfoInput): Promise<void> => {
    try {
      const updated = await profileService.updatePersonalInfoAsync(input);
      this.state = {
        ...this.state,
        profile: updated,
        stagedMessage: 'Personal information saved successfully.',
      };
    } catch (err: any) {
      this.state = {
        ...this.state,
        stagedMessage: err?.message || 'Failed to save personal information to server.',
      };
    }
    this.notify();
  };

  public updateAdminDetails = (input: AdminDetailsInput): void => {
    const updated = profileService.updateAdminDetails(input);
    this.state = {
      ...this.state,
      profile: updated,
      stagedMessage: 'Administrative details updated locally.',
    };
    this.notify();
  };

  public updateAvatar = async (avatar: string | null): Promise<void> => {
    try {
      const updated = await profileService.updateAvatarAsync(avatar);
      this.state = {
        ...this.state,
        profile: updated,
        stagedMessage: 'Profile avatar saved successfully.',
      };
    } catch (err: any) {
      this.state = {
        ...this.state,
        stagedMessage: err?.message || 'Failed to save profile avatar to server.',
      };
    }
    this.notify();
  };

  public changePassword = async (input: ChangePasswordInput): Promise<{ success: boolean; message: string }> => {
    const res = await profileService.changePassword(input);
    if (res.success) {
      this.state = {
        ...this.state,
        stagedMessage: res.message,
      };
      this.notify();
    }
    return res;
  };

  public stageMessage = (message: string): void => {
    this.state = {
      ...this.state,
      stagedMessage: message,
    };
    this.notify();
  };

  public consumeStagedMessage = (): string | null => {
    const msg = this.state.stagedMessage;
    if (msg) {
      this.state = {
        ...this.state,
        stagedMessage: null,
      };
      this.notify();
    }
    return msg;
  };
}

export const profileStore = new ProfileStore();

export function useProfile(): {
  profile: AdminProfile;
  stagedMessage: string | null;
  updatePersonalInfo: (input: PersonalInfoInput) => void;
  updateAdminDetails: (input: AdminDetailsInput) => void;
  updateAvatar: (avatar: string | null) => void;
  changePassword: (input: ChangePasswordInput) => Promise<{ success: boolean; message: string }>;
  consumeStagedMessage: () => string | null;
  stageMessage: (msg: string) => void;
} {
  const state = useSyncExternalStore(
    profileStore.subscribe,
    profileStore.getSnapshot,
    profileStore.getSnapshot
  );

  return {
    profile: state.profile,
    stagedMessage: state.stagedMessage,
    updatePersonalInfo: profileStore.updatePersonalInfo,
    updateAdminDetails: profileStore.updateAdminDetails,
    updateAvatar: profileStore.updateAvatar,
    changePassword: profileStore.changePassword,
    consumeStagedMessage: profileStore.consumeStagedMessage,
    stageMessage: profileStore.stageMessage,
  };
}
