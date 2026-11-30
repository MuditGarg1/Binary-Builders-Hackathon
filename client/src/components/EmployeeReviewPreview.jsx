import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Search,
  FileText,
  User,
  Clock,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';

export default function EmployeeReviewPreview({
  onBackToCustomer,
  onRefresh,
}) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [employeeNotes, setEmployeeNotes] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/applications');
      const data = await res.json();
      if (data.status === 'ok') {
        setApplications(data.applications || []);
        if (data.applications?.length > 0 && !selectedApp) {
          setSelectedApp(data.applications[0]);
        }
      }
    } catch (err) {
      console.error('Failed to load applications:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleDecision = async (decision) => {
    if (!selectedApp) return;
    setActionLoading(true);
    setFeedbackMsg(null);
    try {
      const res = await fetch(`/api/applications/${selectedApp.applicationId}/decision`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          decision,
          notes: employeeNotes,
          reviewedBy: 'Senior Onboarding Officer (Demo)',
        }),
      });
      const data = await res.json();
      if (data.status === 'ok') {
        setFeedbackMsg({
          type: 'success',
          text: `Application ${selectedApp.applicationId} marked as ${decision}`,
        });
        setSelectedApp(data.application);
        // Refresh list
        await fetchApplications();
      } else {
        setFeedbackMsg({ type: 'error', text: data.message || 'Action failed' });
      }
    } catch (err) {
      setFeedbackMsg({ type: 'error', text: err.message || 'Action failed' });
    } finally {
      setActionLoading(false);
    }
  };

  const filteredApps = applications.filter((app) => {
    const matchesFilter = filter === 'ALL' || app.status === filter;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      !searchTerm ||
      app.fullName?.toLowerCase().includes(term) ||
      app.panNumber?.toLowerCase().includes(term) ||
      app.applicationId?.toLowerCase().includes(term);
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'APPROVED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="h-3 w-3" />
            Approved
          </span>
        );
      case 'CORRECTION_REQUIRED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
            <AlertTriangle className="h-3 w-3" />
            Correction Required
          </span>
        );
      case 'REJECTED':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800">
            <XCircle className="h-3 w-3" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800">
            <Clock className="h-3 w-3" />
            Under Review
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-indigo-950 p-5 text-white shadow-sm">
        <div>
          <h2 className="text-xl font-bold">Bank Employee Review & Approval Portal</h2>
          <p className="text-xs text-indigo-200 mt-1">
            Review submitted individual savings account onboarding applications, inspect uploaded documents, check AI registry verification, and authorize account opening.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchApplications}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-800 bg-indigo-900/80 px-3.5 py-2 text-xs font-semibold hover:bg-indigo-800"
          >
            <RotateCcw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Queue
          </button>
          <button
            type="button"
            onClick={onBackToCustomer}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
          >
            Switch to Customer Portal
          </button>
        </div>
      </div>

      {feedbackMsg && (
        <div
          className={`p-4 rounded-xl text-xs font-semibold ${
            feedbackMsg.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          {feedbackMsg.text}
        </div>
      )}

      {/* Main Grid: Application List on Left, Selected Application Details on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Applications Queue (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            {/* Search and Filters */}
            <div className="relative mb-3">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, PAN, or ID..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 text-xs font-semibold">
              {['ALL', 'UNDER_REVIEW', 'APPROVED', 'CORRECTION_REQUIRED'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-lg px-2.5 py-1 transition ${
                    filter === f
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* List items */}
          <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
            {loading ? (
              <div className="p-8 text-center text-xs text-slate-500">Loading applications...</div>
            ) : filteredApps.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500">
                No applications matching filter. Submit an application from the Customer Portal to see it here.
              </div>
            ) : (
              filteredApps.map((app) => (
                <div
                  key={app.applicationId}
                  onClick={() => {
                    setSelectedApp(app);
                    setEmployeeNotes(app.employeeNotes || '');
                  }}
                  className={`cursor-pointer rounded-2xl border p-4 transition-all duration-200 ${
                    selectedApp?.applicationId === app.applicationId
                      ? 'border-blue-600 bg-blue-50/40 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-slate-900">{app.fullName}</p>
                      <p className="text-[11px] font-mono text-slate-500 mt-0.5">
                        {app.applicationId} • PAN: {app.panNumber}
                      </p>
                    </div>
                    {getStatusBadge(app.status)}
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-100 pt-2">
                    <span>Aadhaar: •••• {String(app.aadhaarNumber || '').slice(-4)}</span>
                    <span className="font-semibold text-blue-600">
                      Match: {app.validationResults?.matchScore || 0}%
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Detailed Application Review (7 Cols) */}
        <div className="lg:col-span-7">
          {selectedApp ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{selectedApp.fullName}</h3>
                    {getStatusBadge(selectedApp.status)}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Application ID: <span className="font-mono font-bold text-slate-700">{selectedApp.applicationId}</span>
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-1.5 text-right">
                  <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">AI Match Score</p>
                  <p className="text-base font-extrabold text-blue-700">
                    {selectedApp.validationResults?.matchScore || 0}%
                  </p>
                </div>
              </div>

              {/* Data & Identity Verification Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1.5">
                  <p className="font-bold text-slate-800 flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-blue-600" />
                    Applicant Info
                  </p>
                  <p><span className="text-slate-500">DOB:</span> {selectedApp.dateOfBirth}</p>
                  <p><span className="text-slate-500">Mobile:</span> {selectedApp.mobile}</p>
                  <p><span className="text-slate-500">Email:</span> {selectedApp.email}</p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1.5">
                  <p className="font-bold text-slate-800 flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-blue-600" />
                    Identity & Address
                  </p>
                  <p><span className="text-slate-500">PAN:</span> <span className="font-mono font-bold">{selectedApp.panNumber}</span></p>
                  <p><span className="text-slate-500">Aadhaar:</span> <span className="font-mono font-bold">{selectedApp.aadhaarNumber}</span></p>
                  <p><span className="text-slate-500">Address:</span> {selectedApp.address?.street}, {selectedApp.address?.city}, {selectedApp.address?.state} - {selectedApp.address?.postalCode}</p>
                </div>
              </div>

              {/* AI & Registry Consistency Check */}
              <div className="rounded-xl border border-slate-200 p-4 bg-slate-50/50 space-y-3">
                <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4 text-indigo-600" />
                  Deterministic & AI Consistency Analysis
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="rounded-lg bg-white border border-slate-200 p-2 text-center">
                    <span className="text-[10px] text-slate-500 block">PAN Match</span>
                    <span className={`font-bold ${selectedApp.validationResults?.panRegistryMatch ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {selectedApp.validationResults?.panRegistryMatch ? 'Verified' : 'Unconfirmed'}
                    </span>
                  </div>
                  <div className="rounded-lg bg-white border border-slate-200 p-2 text-center">
                    <span className="text-[10px] text-slate-500 block">Aadhaar Match</span>
                    <span className={`font-bold ${selectedApp.validationResults?.aadhaarRegistryMatch ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {selectedApp.validationResults?.aadhaarRegistryMatch ? 'Verified' : 'Unconfirmed'}
                    </span>
                  </div>
                  <div className="rounded-lg bg-white border border-slate-200 p-2 text-center">
                    <span className="text-[10px] text-slate-500 block">Name Match</span>
                    <span className={`font-bold ${selectedApp.validationResults?.nameMatch ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {selectedApp.validationResults?.nameMatch ? 'Verified' : 'Mismatch'}
                    </span>
                  </div>
                  <div className="rounded-lg bg-white border border-slate-200 p-2 text-center">
                    <span className="text-[10px] text-slate-500 block">DOB Match</span>
                    <span className={`font-bold ${selectedApp.validationResults?.dobMatch ? 'text-emerald-700' : 'text-amber-700'}`}>
                      {selectedApp.validationResults?.dobMatch ? 'Verified' : 'Mismatch'}
                    </span>
                  </div>
                </div>

                {selectedApp.validationResults?.issues?.length > 0 && (
                  <div className="space-y-1.5 mt-2">
                    {selectedApp.validationResults.issues.map((iss, i) => (
                      <div
                        key={i}
                        className={`p-2 rounded-lg text-xs flex items-start gap-2 ${
                          iss.severity === 'error'
                            ? 'bg-rose-50 text-rose-900 border border-rose-200'
                            : 'bg-amber-50 text-amber-900 border border-amber-200'
                        }`}
                      >
                        <AlertTriangle className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                        <div>
                          <p className="font-bold">{iss.message}</p>
                          <p className="text-[11px] opacity-80 mt-0.5">{iss.explanation}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Uploaded Documents Side by Side */}
              <div>
                <p className="text-xs font-bold text-slate-800 mb-2">Uploaded Identity Documents</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-slate-200 p-3 bg-slate-50">
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="text-xs font-semibold text-slate-700">PAN Card</p>
                      {selectedApp.validationResults?.documentAnalysis?.pan && (
                        <span className={`text-[11px] font-bold ${
                          selectedApp.validationResults.documentAnalysis.pan.isFake ? 'text-rose-600' : 'text-emerald-700'
                        }`}>
                          {selectedApp.validationResults.documentAnalysis.pan.matchPercentage}% {selectedApp.validationResults.documentAnalysis.pan.isFake ? 'FAKE' : 'Authentic'}
                        </span>
                      )}
                    </div>
                    {selectedApp.documents?.panCard?.dataUrl ? (
                      <img
                        src={selectedApp.documents.panCard.dataUrl}
                        alt="PAN Card"
                        className="rounded-lg border border-slate-200 w-full max-h-40 object-contain bg-white"
                      />
                    ) : (
                      <p className="text-xs text-slate-400 italic py-6 text-center">No image uploaded</p>
                    )}
                  </div>

                  <div className="rounded-xl border border-slate-200 p-3 bg-slate-50">
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="text-xs font-semibold text-slate-700">Aadhaar Card</p>
                      {selectedApp.validationResults?.documentAnalysis?.aadhaar && (
                        <span className={`text-[11px] font-bold ${
                          selectedApp.validationResults.documentAnalysis.aadhaar.isFake ? 'text-rose-600' : 'text-emerald-700'
                        }`}>
                          {selectedApp.validationResults.documentAnalysis.aadhaar.matchPercentage}% {selectedApp.validationResults.documentAnalysis.aadhaar.isFake ? 'FAKE' : 'Authentic'}
                        </span>
                      )}
                    </div>
                    {selectedApp.documents?.aadhaarCard?.dataUrl ? (
                      <img
                        src={selectedApp.documents.aadhaarCard.dataUrl}
                        alt="Aadhaar Card"
                        className="rounded-lg border border-slate-200 w-full max-h-40 object-contain bg-white"
                      />
                    ) : (
                      <p className="text-xs text-slate-400 italic py-6 text-center">No image uploaded</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Review Decision Actions */}
              <div className="border-t border-slate-100 pt-4 space-y-3">
                <label className="block text-xs font-bold text-slate-800">
                  Officer Review Notes / Correction Instructions
                </label>
                <textarea
                  value={employeeNotes}
                  onChange={(e) => setEmployeeNotes(e.target.value)}
                  placeholder="Enter notes or specific correction instructions for the customer..."
                  rows={2}
                  className="w-full rounded-xl border border-slate-200 p-2.5 text-xs focus:border-blue-500 focus:outline-none"
                />

                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleDecision('CORRECTION_REQUIRED')}
                    className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100 transition"
                  >
                    Request Correction
                  </button>

                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleDecision('REJECTED')}
                    className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 transition"
                  >
                    Reject Application
                  </button>

                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleDecision('APPROVED')}
                    className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition"
                  >
                    Approve & Open Account
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center text-xs text-slate-500">
              Select an application from the queue to inspect documents and make approval decisions.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
