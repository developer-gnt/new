import React from 'react';
import { ShieldCheck, Award, Briefcase, Building, CheckCircle2, Clock, Calendar, Edit3 } from 'lucide-react';
import type { AdminProfile } from '../types/profile.types';

interface AdminDetailsCardProps {
  profile: AdminProfile;
  onEdit: () => void;
}

export const AdminDetailsCard: React.FC<AdminDetailsCardProps> = ({ profile, onEdit }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-6 mb-6 w-full min-w-0 box-border">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-[#F0F5F9] flex items-center justify-center shrink-0">
            <ShieldCheck size={18} color="#06294D" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-[#011F39] m-0">Admin & Governance Details</h2>
            <p className="text-xs text-slate-500 m-0 mt-0.5">
              Trust designations, administrative privileges, and validity tenures.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-300 text-[#06294D] text-xs font-semibold cursor-pointer transition-colors self-start sm:self-auto shrink-0"
        >
          <Edit3 size={14} color="#06294D" />
          <span>Edit Governance</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full min-w-0">
        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <Award size={14} className="text-slate-500 shrink-0" />
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Administrator ID
            </span>
          </div>
          <span className="text-sm font-bold text-[#06294D] break-words">{profile.adminId}</span>
        </div>

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <Briefcase size={14} className="text-slate-500 shrink-0" />
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Administrative Role
            </span>
          </div>
          <span className="text-sm font-semibold text-slate-900 break-words">{profile.role}</span>
        </div>

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <Building size={14} className="text-slate-500 shrink-0" />
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Executive Department
            </span>
          </div>
          <span className="text-sm font-semibold text-slate-900 break-words">
            {profile.department || 'Central Executive Committee'}
          </span>
        </div>

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <Award size={14} className="text-slate-500 shrink-0" />
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Official Designation
            </span>
          </div>
          <span className="text-sm font-semibold text-slate-900 break-words">
            {profile.designation || 'Trustee & Board Officer'}
          </span>
        </div>

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Account Status
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full w-fit mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span className="text-xs font-bold text-emerald-800">{profile.accountStatus}</span>
          </div>
        </div>

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-slate-500 shrink-0" />
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Member Since
            </span>
          </div>
          <span className="text-sm font-semibold text-slate-900 break-words">{profile.memberSince}</span>
        </div>

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-amber-600 shrink-0" />
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Card Expiration / Valid Till
            </span>
          </div>
          <span className="text-sm font-bold text-amber-800 break-words">{profile.validTill}</span>
        </div>

        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Central ID Authority
            </span>
          </div>
          <span className="text-sm font-semibold text-emerald-800 break-words">
            Verified Central Governing Council
          </span>
        </div>
      </div>
    </div>
  );
};
