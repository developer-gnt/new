import type React from 'react';
import { useState, useRef, useEffect } from 'react';
import {
  MoreVertical,
  Eye,
  CheckCircle2,
  XCircle,
  FileCheck,
  Calendar,
  Users,
} from 'lucide-react';
import type { AssistanceRequest } from '../types/assistance.types';
import { AssistanceStatusBadge } from './AssistanceStatusBadge';
import { URGENCY_CONFIG } from '../data/assistanceFixtures';

interface SeekerRowCardProps {
  request: AssistanceRequest;
  onView: (request: AssistanceRequest) => void;
  onReview: (request: AssistanceRequest) => void;
  onQuickApprove?: (request: AssistanceRequest) => void;
  onQuickReject?: (request: AssistanceRequest) => void;
}

export const SeekerRowCard: React.FC<SeekerRowCardProps> = ({
  request,
  onView,
  onReview,
  onQuickApprove,
  onQuickReject,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const displayId = `#DS${request.id.replace(/-/g, '').slice(0, 8).toUpperCase()}`;

  const isReviewable =
    request.status === 'PENDING' || request.status === 'UNDER_REVIEW';

  const raised = Number(request.raised_amount) || 0;
  const requested = Number(request.requested_amount) || 1;
  const truePct = requested > 0 ? Math.round((raised / requested) * 100) : 0;
  const progressPct = Math.min(100, Math.max(0, truePct));

  const formattedDate = request.created_at
    ? new Date(request.created_at).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '—';

  const urgency = request.urgency || 'NORMAL';
  const urgencyStyle = URGENCY_CONFIG[urgency] || URGENCY_CONFIG.NORMAL;

  const getInitials = (name: string): string => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return (name[0] || 'S').toUpperCase();
  };

  return (
    <tr
      style={{
        borderBottom: '1px solid #E5E7EB',
        transition: 'background-color 0.15s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#F9FAFB';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      {/* Seeker Identity (Avatar, Name, ID, Age/Location) */}
      <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {request.image_url ? (
            <img
              src={request.image_url}
              alt={request.full_name}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid #E5E7EB',
                flexShrink: 0,
              }}
            />
          ) : (
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: '#011F39',
                color: '#FAD465',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '15px',
                fontWeight: 700,
                flexShrink: 0,
                border: '2px solid #E5E7EB',
              }}
            >
              {getInitials(request.full_name)}
            </div>
          )}

          <div>
            <div
              onClick={() => onView(request)}
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: '#011F39',
                cursor: 'pointer',
              }}
            >
              {request.full_name}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px', marginTop: '3px' }}>
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: '11.5px',
                  fontWeight: 600,
                  backgroundColor: '#F3F4F6',
                  color: '#4B5563',
                  padding: '1px 6px',
                  borderRadius: '4px',
                }}
              >
                {displayId}
              </span>
              {request.city && (
                <span style={{ fontSize: '11.5px', color: '#6B7280' }}>
                  • {request.city}{request.state ? `, ${request.state}` : ''}
                </span>
              )}
            </div>
          </div>
        </div>
      </td>

      {/* Cause Category & Urgency */}
      <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>
        <div style={{ fontSize: '13px', fontWeight: 600, color: '#011F39' }}>
          {request.reason}
        </div>
        <div style={{ marginTop: '4px', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              padding: '2px 7px',
              borderRadius: '4px',
              backgroundColor: urgencyStyle.bg,
              color: urgencyStyle.color,
              border: `1px solid ${urgencyStyle.border}`,
            }}
          >
            {urgencyStyle.label}
          </span>
          {request.age && (
            <span style={{ fontSize: '11px', color: '#6B7280' }}>
              Age {request.age} yrs
            </span>
          )}
        </div>
      </td>

      {/* Funding Progress (Requested vs Raised) */}
      <td style={{ padding: '14px 16px', verticalAlign: 'middle', minWidth: '180px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '4px' }}>
          <span style={{ fontWeight: 700, color: '#011F39' }}>
            ₹{raised.toLocaleString('en-IN')}
          </span>
          <span style={{ color: '#6B7280' }}>
            of ₹{requested.toLocaleString('en-IN')}
          </span>
        </div>

        {/* Progress Bar */}
        <div
          style={{
            width: '100%',
            height: '6px',
            borderRadius: '9999px',
            backgroundColor: '#E5E7EB',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: '100%',
              borderRadius: '9999px',
              backgroundColor: truePct >= 100 ? '#059669' : '#011F39',
              transition: 'width 0.4s ease',
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: truePct >= 100 ? '#059669' : '#4B5563' }}>
            {truePct}% funded
          </span>
          {request.donor_count !== undefined && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '11px', color: '#6B7280' }}>
              <Users size={11} />
              <span>{request.donor_count} donors</span>
            </span>
          )}
        </div>
      </td>

      {/* Contact & Date */}
      <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>
        <div style={{ fontSize: '13px', fontWeight: 500, color: '#1F2937' }}>
          {request.mobile}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11.5px', color: '#6B7280', marginTop: '3px' }}>
          <Calendar size={12} color="#9CA3AF" />
          <span>{formattedDate}</span>
        </div>
      </td>

      {/* Lifecycle Status Badge */}
      <td style={{ padding: '14px 16px', verticalAlign: 'middle' }}>
        <AssistanceStatusBadge status={request.status} />
      </td>

      {/* Row Context Menu Actions */}
      <td style={{ padding: '14px 16px', verticalAlign: 'middle', textAlign: 'right' }}>
        <div style={{ position: 'relative', display: 'inline-block' }} ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              padding: '6px',
              borderRadius: '6px',
              border: '1px solid #E5E7EB',
              backgroundColor: '#FFFFFF',
              color: '#4B5563',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-label="Actions"
          >
            <MoreVertical size={16} />
          </button>

          {menuOpen && (
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: '100%',
                marginTop: '4px',
                width: '190px',
                backgroundColor: '#FFFFFF',
                borderRadius: '8px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                border: '1px solid #E5E7EB',
                zIndex: 50,
                padding: '4px 0',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onView(request);
                }}
                style={menuItemStyle}
              >
                <Eye size={15} color="#011F39" />
                <span>View Full Details</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onReview(request);
                }}
                style={menuItemStyle}
              >
                <FileCheck size={15} color="#2563EB" />
                <span>Manage Aid & Progress</span>
              </button>

              {isReviewable && (
                <>
                  <div style={{ height: '1px', backgroundColor: '#E5E7EB', margin: '4px 0' }} />

                  {onQuickApprove && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onQuickApprove(request);
                      }}
                      style={{ ...menuItemStyle, color: '#059669' }}
                    >
                      <CheckCircle2 size={15} color="#059669" />
                      <span>Approve Cause</span>
                    </button>
                  )}

                  {onQuickReject && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onQuickReject(request);
                      }}
                      style={{ ...menuItemStyle, color: '#DC2626' }}
                    >
                      <XCircle size={15} color="#DC2626" />
                      <span>Decline Request</span>
                    </button>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </td>
    </tr>
  );
};

const menuItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  width: '100%',
  padding: '8px 14px',
  fontSize: '13px',
  fontWeight: 500,
  color: '#374151',
  background: 'none',
  border: 'none',
  textAlign: 'left',
  cursor: 'pointer',
};

export const SeekerMobileCard: React.FC<SeekerRowCardProps> = ({
  request,
  onView,
  onReview,
}) => {
  const displayId = `#DS${request.id.replace(/-/g, '').slice(0, 8).toUpperCase()}`;
  const raised = Number(request.raised_amount) || 0;
  const requested = Number(request.requested_amount) || 1;
  const raisedPct =
    requested > 0
      ? Math.min(100, Math.max(0, Math.round((raised / requested) * 100)))
      : 0;

  const formattedDate = request.created_at
    ? new Date(request.created_at).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '—';

  const urgency = request.urgency || 'NORMAL';
  const urgencyStyle = URGENCY_CONFIG[urgency] || URGENCY_CONFIG.NORMAL;

  const parts = request.full_name.trim().split(/\s+/);
  const initials =
    parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : (request.full_name[0] || 'S').toUpperCase();

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 space-y-3 shadow-2xs min-w-0">
      {/* Top row: Beneficiary & Status */}
      <div className="flex items-start justify-between gap-2 min-w-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-full bg-[#011F39] text-[#FAD465] flex items-center justify-center text-sm font-bold shrink-0 border border-slate-200">
            {initials}
          </div>
          <div className="min-w-0">
            <button
              type="button"
              onClick={() => onView(request)}
              className="text-sm font-bold text-[#011F39] hover:underline text-left truncate block max-w-full cursor-pointer"
            >
              {request.full_name}
            </button>
            <div className="flex items-center flex-wrap gap-1.5 mt-0.5">
              <span className="font-mono text-[11px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                {displayId}
              </span>
              {request.city && (
                <span className="text-[11px] text-slate-500 truncate">
                  • {request.city}{request.state ? `, ${request.state}` : ''}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <AssistanceStatusBadge status={request.status} />
        </div>
      </div>

      {/* Cause & Urgency */}
      <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100 space-y-1.5 min-w-0">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-xs font-bold text-[#011F39] break-words">{request.reason}</span>
          <span
            className="text-[10.5px] font-semibold px-2 py-0.5 rounded whitespace-nowrap"
            style={{
              backgroundColor: urgencyStyle.bg,
              color: urgencyStyle.color,
              border: `1px solid ${urgencyStyle.border}`,
            }}
          >
            {urgencyStyle.label}
          </span>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex items-center justify-between text-xs mb-1 tabular-nums">
            <span className="font-bold text-[#011F39]">
              ₹{raised.toLocaleString('en-IN')}
            </span>
            <span className="text-slate-500">
              of ₹{requested.toLocaleString('en-IN')} ({raisedPct}%)
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${raisedPct}%`,
                backgroundColor: raisedPct >= 100 ? '#059669' : '#011F39',
              }}
            />
          </div>
        </div>
      </div>

      {/* Footer: Contact, Date & Actions */}
      <div className="flex items-center justify-between gap-2 flex-wrap pt-1 border-t border-slate-100 text-xs">
        <div className="text-slate-600 flex items-center gap-2 flex-wrap">
          <span className="font-medium text-slate-800">{request.mobile}</span>
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
            <Calendar size={11} className="text-slate-400" />
            {formattedDate}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onView(request)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[#011F39] text-[11px] font-semibold cursor-pointer"
          >
            <Eye size={12} />
            <span>Details</span>
          </button>
          <button
            type="button"
            onClick={() => onReview(request)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#011F39] text-[#FAD465] text-[11px] font-semibold cursor-pointer"
          >
            <FileCheck size={12} />
            <span>Manage</span>
          </button>
        </div>
      </div>
    </div>
  );
};

