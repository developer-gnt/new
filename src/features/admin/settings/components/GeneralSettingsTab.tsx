import React, { useState, useEffect } from 'react';
import { Building2, Mail, Phone, Globe, MapPin, Award, Check, Loader2 } from 'lucide-react';
import type { OrganizationSettings } from '../types/settings.types';

interface GeneralSettingsTabProps {
  organization: OrganizationSettings;
  onSave: (data: Partial<OrganizationSettings>) => Promise<void> | void;
  isSaving?: boolean;
}

export const GeneralSettingsTab: React.FC<GeneralSettingsTabProps> = ({
  organization,
  onSave,
  isSaving = false,
}) => {
  const [formData, setFormData] = useState<OrganizationSettings>({ ...organization });
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setFormData({ ...organization });
  }, [organization]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 w-full min-w-0">
      {/* Legal & Registration Block */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-xs w-full min-w-0 overflow-hidden box-border">
        <div className="flex items-start sm:items-center gap-3 pb-3 sm:pb-4 border-b border-slate-100 mb-4 sm:mb-5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-[#EEF2F6] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 text-[#06294D]">
            <Award size={18} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-[#011F39] truncate">
              Legal Trust Identity & Statutory Registrations
            </h3>
            <p className="text-xs text-slate-500 break-words mt-0.5">
              Registered trust credentials under Indian Trust Act 1882 and Income Tax Department.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full min-w-0">
          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">Official Trust Name (English)</label>
            <input
              type="text"
              value={formData.trustName}
              onChange={(e) => setFormData({ ...formData, trustName: e.target.value })}
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">Official Trust Title (Hindi)</label>
            <input
              type="text"
              value={formData.hindiName}
              onChange={(e) => setFormData({ ...formData, hindiName: e.target.value })}
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">Registration Number</label>
            <input
              type="text"
              value={formData.registrationNumber}
              onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">80G Income Tax URN</label>
            <input
              type="text"
              value={formData.urn80G}
              onChange={(e) => setFormData({ ...formData, urn80G: e.target.value })}
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">Permanent Account Number (PAN)</label>
            <input
              type="text"
              value={formData.panNumber}
              onChange={(e) => setFormData({ ...formData, panNumber: e.target.value })}
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">Establishment Year</label>
            <input
              type="text"
              value={formData.foundedYear}
              onChange={(e) => setFormData({ ...formData, foundedYear: e.target.value })}
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
            />
          </div>
        </div>
      </div>

      {/* Secretariat Contact & Address Block */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-xs w-full min-w-0 overflow-hidden box-border">
        <div className="flex items-start sm:items-center gap-3 pb-3 sm:pb-4 border-b border-slate-100 mb-4 sm:mb-5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-[#EEF2F6] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 text-[#06294D]">
            <Building2 size={18} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-[#011F39] truncate">
              Central Secretariat & Official Communication
            </h3>
            <p className="text-xs text-slate-500 break-words mt-0.5">
              Headquarters location, grievance desk helpline and digital contact channels.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full min-w-0">
          <div className="flex flex-col gap-1.5 min-w-0 md:col-span-2">
            <label className="text-xs font-semibold text-slate-700">Secretariat Street Address</label>
            <div className="relative flex items-center w-full min-w-0">
              <MapPin size={16} className="absolute left-3 text-slate-400 pointer-events-none shrink-0" />
              <input
                type="text"
                value={formData.secretariatAddress}
                onChange={(e) => setFormData({ ...formData, secretariatAddress: e.target.value })}
                className="w-full min-w-0 pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">City</label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">State / UT</label>
            <input
              type="text"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">Postal Pincode</label>
            <input
              type="text"
              value={formData.pincode}
              onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
              className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
            />
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">National Helpline Phone</label>
            <div className="relative flex items-center w-full min-w-0">
              <Phone size={16} className="absolute left-3 text-slate-400 pointer-events-none shrink-0" />
              <input
                type="text"
                value={formData.helplinePhone}
                onChange={(e) => setFormData({ ...formData, helplinePhone: e.target.value })}
                className="w-full min-w-0 pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">Official Contact Email</label>
            <div className="relative flex items-center w-full min-w-0">
              <Mail size={16} className="absolute left-3 text-slate-400 pointer-events-none shrink-0" />
              <input
                type="email"
                value={formData.officialEmail}
                onChange={(e) => setFormData({ ...formData, officialEmail: e.target.value })}
                className="w-full min-w-0 pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 min-w-0">
            <label className="text-xs font-semibold text-slate-700">Legal Grievance Desk Email</label>
            <div className="relative flex items-center w-full min-w-0">
              <Mail size={16} className="absolute left-3 text-slate-400 pointer-events-none shrink-0" />
              <input
                type="email"
                value={formData.grievanceEmail}
                onChange={(e) => setFormData({ ...formData, grievanceEmail: e.target.value })}
                className="w-full min-w-0 pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 min-w-0 md:col-span-2">
            <label className="text-xs font-semibold text-slate-700">Official Web Portal</label>
            <div className="relative flex items-center w-full min-w-0">
              <Globe size={16} className="absolute left-3 text-slate-400 pointer-events-none shrink-0" />
              <input
                type="text"
                value={formData.websiteUrl}
                onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                className="w-full min-w-0 pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 min-w-0 md:col-span-2">
            <label className="text-xs font-semibold text-slate-700">Mission & Core Purpose Statement</label>
            <textarea
              rows={3}
              value={formData.missionStatement}
              onChange={(e) => setFormData({ ...formData, missionStatement: e.target.value })}
              className="w-full min-w-0 p-3 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors box-border resize-y font-sans"
            />
          </div>
        </div>
      </div>

      {/* Save Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between sm:justify-end gap-3 pt-1 w-full min-w-0">
        {savedSuccess && (
          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-emerald-600 font-semibold">
            <Check size={14} className="text-emerald-600" />
            <span>Organization profile saved successfully.</span>
          </div>
        )}
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#011F39] hover:bg-[#022c50] text-[#FAD465] text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed w-full sm:w-auto"
        >
          {isSaving ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 size={14} className="animate-spin text-[#FAD465]" />
              <span>Saving to Database...</span>
            </span>
          ) : (
            <span>Save Organization Profile</span>
          )}
        </button>
      </div>
    </form>
  );
};
