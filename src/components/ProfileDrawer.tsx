import React from 'react';
import { 
  User, 
  GraduationCap, 
  DollarSign, 
  Award, 
  Code, 
  X, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { StudentProfile } from '../types';

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  onUpdateProfile: (updated: StudentProfile) => void;
}

export const ProfileDrawer: React.FC<ProfileDrawerProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile,
}) => {
  if (!isOpen) return null;

  const handleChange = (field: keyof StudentProfile, value: any) => {
    onUpdateProfile({
      ...profile,
      [field]: value,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border-l border-slate-800 w-full max-w-xl h-full shadow-2xl overflow-y-auto flex flex-col p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Student Eligibility Profile</h2>
              <p className="text-xs text-slate-400">
                Live parameters evaluated by FormPilot AI agents
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Fields */}
        <div className="space-y-4 text-xs">
          {/* Personal Info */}
          <div className="space-y-3 p-4 bg-slate-950 rounded-xl border border-slate-800">
            <h3 className="font-semibold text-white uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-blue-400" />
              Personal & Contact Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 mb-1">Full Legal Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Institutional Email</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Academic Metrics */}
          <div className="space-y-3 p-4 bg-slate-950 rounded-xl border border-slate-800">
            <h3 className="font-semibold text-white uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
              Academic Standings
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-slate-400 mb-1">College / University</label>
                <input
                  type="text"
                  value={profile.institution}
                  onChange={(e) => handleChange('institution', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Degree</label>
                  <input
                    type="text"
                    value={profile.degree}
                    onChange={(e) => handleChange('degree', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Major / Branch</label>
                  <input
                    type="text"
                    value={profile.major}
                    onChange={(e) => handleChange('major', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Current GPA / Scale</label>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      step="0.01"
                      value={profile.gpa}
                      onChange={(e) => handleChange('gpa', parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-blue-500"
                    />
                    <span className="text-slate-500 font-mono">/ 10</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Socioeconomic & Demographic */}
          <div className="space-y-3 p-4 bg-slate-950 rounded-xl border border-slate-800">
            <h3 className="font-semibold text-white uppercase tracking-wider text-[11px] flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              Socioeconomic & Category Criteria
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 mb-1">Annual Household Income (₹ INR)</label>
                <input
                  type="number"
                  value={profile.familyIncome}
                  onChange={(e) => handleChange('familyIncome', parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Reservation / Social Category</label>
                <select
                  value={profile.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="General">General</option>
                  <option value="General-EWS">General-EWS (Economically Weaker)</option>
                  <option value="OBC-NCL">OBC Non-Creamy Layer</option>
                  <option value="SC/ST">SC / ST</option>
                  <option value="Underrepresented in STEM">Women / Underrepresented in STEM</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 flex justify-end gap-3 mt-auto">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition-colors cursor-pointer"
          >
            Save & Recalculate Readiness
          </button>
        </div>
      </div>
    </div>
  );
};
