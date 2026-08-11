"use client";

import React, { useState, useEffect } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { useWorkspace } from "@/context/WorkspaceContext";
import { DEFAULT_COMPANY_SETTINGS, CompanySettings } from "@/types/CompanySettings";
import { Save, Clock, DollarSign, Calendar, AlertCircle, Palette, MapPin } from "lucide-react";

export default function AdminSettingsView() {
  const { userData, userRole } = useAuth();
  const { companyData } = useWorkspace();
  
  const [settings, setSettings] = useState<CompanySettings>(DEFAULT_COMPANY_SETTINGS);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (companyData?.settings) {
      setSettings({
        attendance: { ...DEFAULT_COMPANY_SETTINGS.attendance, ...companyData.settings.attendance },
        payslips: { ...DEFAULT_COMPANY_SETTINGS.payslips, ...companyData.settings.payslips },
        leave: { ...DEFAULT_COMPANY_SETTINGS.leave, ...companyData.settings.leave },
        branding: { ...DEFAULT_COMPANY_SETTINGS.branding, ...companyData.settings.branding },
        office: { ...DEFAULT_COMPANY_SETTINGS.office, ...companyData.settings.office },
      });
    }
  }, [companyData]);

  const handleSave = async () => {
    if (!userData?.companyId) return;
    setSaving(true);
    setMsg("");
    try {
      await updateDoc(doc(db, "companies", userData.companyId), {
        settings: settings
      });
      setMsg("✅ Settings saved successfully!");
      setTimeout(() => setMsg(""), 3000);
    } catch (err: any) {
      setMsg(`❌ Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleAttendanceChange = (field: keyof CompanySettings["attendance"], value: any) => {
    setSettings(prev => ({ ...prev, attendance: { ...prev.attendance, [field]: value } }));
  };

  const handlePayslipChange = (field: keyof CompanySettings["payslips"], value: any) => {
    setSettings(prev => ({ ...prev, payslips: { ...prev.payslips, [field]: value } }));
  };

  const handleLeaveChange = (field: keyof CompanySettings["leave"], value: any) => {
    setSettings(prev => ({ ...prev, leave: { ...prev.leave, [field]: value } }));
  };

  const handleBrandingChange = (field: keyof CompanySettings["branding"], value: any) => {
    setSettings(prev => ({ ...prev, branding: { ...prev.branding, [field]: value } }));
  };

  const handleOfficeChange = (field: keyof CompanySettings["office"], value: any) => {
    setSettings(prev => ({ ...prev, office: { ...prev.office, [field]: value } }));
  };

  if (!userData) return <div className="p-8">Loading...</div>;

  const isAdmin = ["superadmin", "admin", "businessowner"].includes(userRole?.toLowerCase() || "");
  if (!isAdmin) {
    return (
      <div className="p-8 flex flex-col items-center justify-center h-full text-slate-500">
        <AlertCircle size={48} className="mb-4 text-rose-500 opacity-50" />
        <h2 className="text-xl font-bold text-slate-700">Access Denied</h2>
        <p>Only Business Owners and Super Admins can modify company settings.</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto font-sans animate-in fade-in duration-300">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Company Settings</h1>
          <p className="text-slate-500 font-medium mt-1">Configure global policies, attendance timings, and payroll defaults.</p>
        </div>
        <button 
          onClick={handleSave} 
          disabled={saving}
          className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition shadow-sm shadow-indigo-200 disabled:opacity-50"
        >
          <Save size={18} />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {msg && (
        <div className={`mb-6 p-4 rounded-xl font-semibold ${msg.includes('✅') ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
          {msg}
        </div>
      )}

      <div className="space-y-6">
        {/* Branding Settings */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
              <Palette size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Company Branding</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Company Logo URL</label>
              <input 
                type="text" 
                value={settings.branding?.companyLogoUrl || ""}
                onChange={e => handleBrandingChange("companyLogoUrl", e.target.value)}
                placeholder="https://..."
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Primary Brand Color (Hex)</label>
              <div className="flex items-center gap-3">
                <input 
                  type="color" 
                  value={settings.branding?.primaryColor || "#4f46e5"}
                  onChange={e => handleBrandingChange("primaryColor", e.target.value)}
                  className="w-12 h-10 rounded cursor-pointer border-none"
                />
                <input 
                  type="text" 
                  value={settings.branding?.primaryColor || "#4f46e5"}
                  onChange={e => handleBrandingChange("primaryColor", e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Office & Timezone */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center">
              <MapPin size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Office & Operations</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Primary Timezone</label>
              <select 
                value={settings.office?.timezone || "UTC"}
                onChange={e => handleOfficeChange("timezone", e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="UTC">UTC</option>
                <option value="America/New_York">Eastern Time (US)</option>
                <option value="America/Los_Angeles">Pacific Time (US)</option>
                <option value="Europe/London">London (UK)</option>
                <option value="Asia/Kolkata">India Standard Time (IST)</option>
                <option value="Australia/Sydney">Sydney (AEST)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Working Days</label>
              <input 
                type="text" 
                value={(settings.office?.workingDays || []).join(", ")}
                onChange={e => handleOfficeChange("workingDays", e.target.value.split(",").map(d => d.trim()))}
                placeholder="Monday, Tuesday, Wednesday..."
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <p className="text-xs text-slate-500 mt-1">Comma separated days</p>
            </div>
          </div>
        </div>

        {/* Attendance Settings */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
              <Clock size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Attendance & Shifts</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Shift Start Time</label>
              <input 
                type="time" 
                value={settings.attendance.shiftStartTime}
                onChange={e => handleAttendanceChange("shiftStartTime", e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Shift End Time</label>
              <input 
                type="time" 
                value={settings.attendance.shiftEndTime}
                onChange={e => handleAttendanceChange("shiftEndTime", e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Grace Period (Minutes)</label>
              <input 
                type="number" 
                value={settings.attendance.gracePeriodMinutes}
                onChange={e => handleAttendanceChange("gracePeriodMinutes", Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Half-Day Threshold (Hours)</label>
              <input 
                type="number" 
                value={settings.attendance.halfDayThresholdHours}
                onChange={e => handleAttendanceChange("halfDayThresholdHours", Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Payroll Settings */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <DollarSign size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Payroll & Payslips</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Currency Symbol/Code</label>
              <input 
                type="text" 
                value={settings.payslips.currency}
                onChange={e => handlePayslipChange("currency", e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g., $, USD, INR"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Basic Salary Percentage (%)</label>
              <input 
                type="number" 
                value={settings.payslips.basicSalaryPercentage}
                onChange={e => handlePayslipChange("basicSalaryPercentage", Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">HRA Percentage (%)</label>
              <input 
                type="number" 
                value={settings.payslips.hraPercentage}
                onChange={e => handlePayslipChange("hraPercentage", Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Leave Policies */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
              <Calendar size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Leave Policies</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Annual Leaves Allowed (Per Year)</label>
              <input 
                type="number" 
                value={settings.leave.annualLeavesAllowed}
                onChange={e => handleLeaveChange("annualLeavesAllowed", Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Sick Leaves Allowed (Per Year)</label>
              <input 
                type="number" 
                value={settings.leave.sickLeavesAllowed}
                onChange={e => handleLeaveChange("sickLeavesAllowed", Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
