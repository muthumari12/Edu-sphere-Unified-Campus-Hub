import React, { useState, useEffect } from 'react';
import { hodService } from '../../services/hod.service';
import { HodProfileData, UpdateHodProfileForm } from '../../types/hod.types';
import { PageHeader } from '../../components/navigation/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Select } from '../../components/ui/Select';
import { Modal } from '../../components/ui/Modal';
import { LoadingState } from '../../components/feedback/LoadingState';
import { useToast } from '../../components/feedback/Toast';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Building2,
  GraduationCap,
  Calendar,
  Edit3,
  ShieldCheck,
} from 'lucide-react';

export const HodProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<HodProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState<UpdateHodProfileForm>({
    mobileNumber: '',
    address: '',
    qualification: '',
    dob: '',
    gender: 'MALE',
  });

  const { showToast } = useToast();

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const data = await hodService.getProfile();
      setProfile(data);
      setEditForm({
        mobileNumber: data.mobileNumber || '',
        address: data.address || '',
        qualification: data.qualification || '',
        dob: data.dob || '',
        gender: data.gender || 'MALE',
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load profile';
      showToast(errorMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await hodService.updateProfile(editForm);
      setProfile(updated);
      setShowEditModal(false);
      showToast('Profile updated successfully!', 'success');
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to update profile';
      showToast(errorMsg, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingState message="Loading HOD profile..." />;
  }

  if (!profile) {
    return (
      <div className="p-6 text-center text-slate-500 dark:text-slate-400">
        Profile information could not be loaded.
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <PageHeader
        title="Head of Department Profile"
        description="View and manage your executive credentials, departmental leadership details, and contact information."
        action={
          <Button
            onClick={() => {
              setEditForm({
                mobileNumber: profile.mobileNumber || '',
                address: profile.address || '',
                qualification: profile.qualification || '',
                dob: profile.dob || '',
                gender: profile.gender || 'MALE',
              });
              setShowEditModal(true);
            }}
            className="flex items-center gap-2"
          >
            <Edit3 className="w-4 h-4" />
            Edit Profile
          </Button>
        }
      />

      {/* Main Identity Banner Card */}
      <Card className="overflow-hidden border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="h-28 bg-gradient-to-r from-purple-800 via-indigo-700 to-blue-800" />
        <CardContent className="px-6 pb-6 pt-0 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between -mt-12 mb-4 gap-4">
            <div className="flex items-end gap-4">
              <div className="w-24 h-24 rounded-2xl bg-white dark:bg-slate-900 border-4 border-white dark:border-slate-900 shadow-md flex items-center justify-center text-purple-600 dark:text-purple-400 font-bold text-3xl">
                {profile.fullName ? profile.fullName.charAt(0).toUpperCase() : 'H'}
              </div>
              <div className="pb-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {profile.fullName}
                  </h2>
                  <Badge variant="indigo">Head of Department</Badge>
                  <Badge variant="blue">{profile.departmentCode}</Badge>
                  {profile.isActive && <Badge variant="emerald">Active Tenure</Badge>}
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-1">
                  <span>Emp ID: {profile.employeeId}</span>
                  <span>•</span>
                  <span>{profile.departmentName}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Department Administrator</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">Department Email</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                  {profile.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">Phone</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {profile.mobileNumber || 'Not specified'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">Tenure Start</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {profile.startDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">Qualification</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                  {profile.qualification || 'Not specified'}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Leadership & Departmental Info */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Building2 className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              Department Leadership & Academic Position
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Employee ID</span>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.employeeId}
                </p>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Designation</span>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.designation}
                </p>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Department</span>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.departmentName} ({profile.departmentCode})
                </p>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Highest Qualification</span>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.qualification}
                </p>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Joining Year</span>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.joiningYear}
                </p>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Tenure Date</span>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.startDate}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal & Contact Details */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <User className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              Personal & Contact Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Gender</span>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.gender || 'Not specified'}
                </p>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Date of Birth</span>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.dob || 'Not specified'}
                </p>
              </div>
              <div className="col-span-2">
                <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  Office / Residential Address
                </span>
                <p className="text-sm text-slate-800 dark:text-slate-200 mt-1 whitespace-pre-wrap">
                  {profile.address || 'No address recorded.'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit HOD Profile"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Qualification
            </label>
            <Input
              value={editForm.qualification || ''}
              onChange={(e) => setEditForm({ ...editForm, qualification: e.target.value })}
              placeholder="e.g. Ph.D. in Computer Science"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Gender
              </label>
              <Select
                value={editForm.gender || 'MALE'}
                onChange={(e) => setEditForm({ ...editForm, gender: e.target.value as 'MALE' | 'FEMALE' | 'OTHER' })}
                options={[
                  { value: 'MALE', label: 'Male' },
                  { value: 'FEMALE', label: 'Female' },
                  { value: 'OTHER', label: 'Other' },
                ]}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Date of Birth
              </label>
              <Input
                type="date"
                value={editForm.dob || ''}
                onChange={(e) => setEditForm({ ...editForm, dob: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Phone Number
            </label>
            <Input
              value={editForm.mobileNumber || ''}
              onChange={(e) => setEditForm({ ...editForm, mobileNumber: e.target.value })}
              placeholder="+91 9876543210"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Address
            </label>
            <Textarea
              rows={3}
              value={editForm.address || ''}
              onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
              placeholder="Enter your address..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowEditModal(false)}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default HodProfilePage;
