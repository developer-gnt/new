import React, { useState, useEffect } from 'react';
import {
  Wrench,
  Database,
  Download,
  Trash2,
  AlertOctagon,
  CheckCircle2,
  Server,
} from 'lucide-react';
import type { SystemSettings } from '../types/settings.types';
import { settingsService } from '../services/settingsService';

interface SystemMaintenanceTabProps {
  system: SystemSettings;
  onUpdate: (sys: Partial<SystemSettings>) => void;
  onOpenMaintenanceModal: () => void;
  onOpenClearCacheModal: () => void;
}

export const SystemMaintenanceTab: React.FC<SystemMaintenanceTabProps> = ({
  system,
  onUpdate,
  onOpenMaintenanceModal,
  onOpenClearCacheModal,
}) => {
  const [maintenanceMsg, setMaintenanceMsg] = useState(system.maintenanceMessage);

  useEffect(() => {
    setMaintenanceMsg(system.maintenanceMessage);
  }, [system.maintenanceMessage]);

  const handleSaveMessage = () => {
    onUpdate({ maintenanceMessage: maintenanceMsg });
  };

  return (
    <div className="space-y-4 sm:space-y-6 w-full min-w-0">
      {/* Platform & Cluster Health Overview */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-xs w-full min-w-0 overflow-hidden box-border">
        <div className="flex items-start sm:items-center gap-3 pb-3 sm:pb-4 border-b border-slate-100 mb-4 sm:mb-5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-[#EEF2F6] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 text-[#06294D]">
            <Server size={18} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-[#011F39] truncate">
              Platform Cluster & Infrastructure Health
            </h3>
            <p className="text-xs text-slate-500 break-words mt-0.5">
              Live application status, database operational integrity, and software releases.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full min-w-0">
          <div className="bg-slate-50/80 rounded-xl border border-slate-200/80 p-3.5 sm:p-4 flex flex-col gap-1 min-w-0">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Database Status
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
              <strong className="text-sm font-bold text-emerald-600 truncate">{system.databaseStatus}</strong>
            </div>
            <span className="text-[11px] text-slate-400 truncate">PostgreSQL 16 Cluster</span>
          </div>

          <div className="bg-slate-50/80 rounded-xl border border-slate-200/80 p-3.5 sm:p-4 flex flex-col gap-1 min-w-0">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Platform Release
            </span>
            <strong className="text-sm font-bold text-[#011F39] truncate">{system.appVersion}</strong>
            <span className="text-[11px] text-slate-400 truncate">{system.buildNumber}</span>
          </div>

          <div className="bg-slate-50/80 rounded-xl border border-slate-200/80 p-3.5 sm:p-4 flex flex-col gap-1 min-w-0">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Environment
            </span>
            <strong className="text-sm font-bold text-[#011F39] truncate">{system.environment}</strong>
            <span className="text-[11px] text-slate-400 truncate">AWS Mumbai (ap-south-1)</span>
          </div>

          <div className="bg-slate-50/80 rounded-xl border border-slate-200/80 p-3.5 sm:p-4 flex flex-col gap-1 min-w-0">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              Last System Backup
            </span>
            <strong className="text-xs sm:text-[13px] font-bold text-[#011F39] truncate">{system.lastBackupDate}</strong>
            <span className="text-[11px] text-slate-400 truncate">Encrypted Cloud Storage</span>
          </div>
        </div>
      </div>

      {/* Maintenance Mode Governance */}
      <div
        className={`rounded-xl sm:rounded-2xl border p-4 sm:p-6 shadow-xs w-full min-w-0 overflow-hidden box-border transition-colors ${
          system.maintenanceMode
            ? 'bg-red-50/60 border-red-300'
            : 'bg-white border-slate-200/90'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 sm:pb-4 border-b border-slate-100 mb-4 sm:mb-5 min-w-0">
          <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 ${
                system.maintenanceMode ? 'bg-red-100 text-red-600' : 'bg-[#EEF2F6] text-[#06294D]'
              }`}
            >
              <AlertOctagon size={18} />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-[#011F39] truncate">
                Emergency Platform Maintenance Mode
              </h3>
              <p className="text-xs text-slate-500 break-words mt-0.5">
                When activated, public member portals and external applications display a maintenance banner.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenMaintenanceModal}
            className={`inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg text-white text-xs sm:text-sm font-semibold shrink-0 cursor-pointer shadow-sm transition-colors w-full sm:w-auto ${
              system.maintenanceMode
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-[#06294D] hover:bg-[#083866]'
            }`}
          >
            <Wrench size={14} />
            <span>
              {system.maintenanceMode ? 'Disable Maintenance' : 'Enable Maintenance'}
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-1.5 w-full min-w-0">
          <label className="text-xs font-semibold text-slate-700">Public Maintenance Banner Message</label>
          <textarea
            rows={2}
            value={maintenanceMsg}
            onChange={(e) => setMaintenanceMsg(e.target.value)}
            onBlur={handleSaveMessage}
            placeholder="Enter public notification text shown during downtime..."
            className="w-full min-w-0 px-3 py-2 text-xs sm:text-sm text-slate-800 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#06294D] transition-colors resize-y box-border"
          />
        </div>
      </div>

      {/* Backup & Cache Management */}
      <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-4 sm:p-6 shadow-xs w-full min-w-0 overflow-hidden box-border">
        <div className="flex items-start sm:items-center gap-3 pb-3 sm:pb-4 border-b border-slate-100 mb-4 sm:mb-5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-[#EEF2F6] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0 text-[#06294D]">
            <Database size={18} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-[#011F39] truncate">
              Configuration Backup & Client Storage
            </h3>
            <p className="text-xs text-slate-500 break-words mt-0.5">
              Export system settings JSON backups or reset temporary client browser cache.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full min-w-0">
          {/* Export JSON */}
          <div className="bg-slate-50/80 p-4 sm:p-5 rounded-xl border border-slate-200/80 flex flex-col justify-between gap-3.5 min-w-0">
            <div className="min-w-0">
              <strong className="text-xs sm:text-sm font-bold text-[#011F39] block mb-1 truncate">Download Configuration Backup</strong>
              <p className="text-xs text-slate-500 leading-relaxed">
                Export a full JSON backup of legal information, dispatch policies, and administrative security rules.
              </p>
            </div>
            <button
              type="button"
              onClick={() => settingsService.exportBackup()}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 sm:py-2.5 rounded-lg bg-white border border-slate-300 text-[#06294D] text-xs sm:text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer w-full"
            >
              <Download size={15} />
              <span>Download JSON Backup</span>
            </button>
          </div>

          {/* Clear Cache */}
          <div className="bg-slate-50/80 p-4 sm:p-5 rounded-xl border border-slate-200/80 flex flex-col justify-between gap-3.5 min-w-0">
            <div className="min-w-0">
              <strong className="text-xs sm:text-sm font-bold text-[#011F39] block mb-1 truncate">Clear Local Platform Cache</strong>
              <p className="text-xs text-slate-500 leading-relaxed">
                Flush temporary view caches and reload latest central API schemas without affecting user sessions.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenClearCacheModal}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 sm:py-2.5 rounded-lg bg-white border border-rose-300 text-rose-600 text-xs sm:text-sm font-semibold hover:bg-rose-50 transition-colors cursor-pointer w-full"
            >
              <Trash2 size={15} />
              <span>Clear Local Cache</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
