import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/admin.service';
import { AdminProfileData } from '../../types/admin.types';
import { PageHeader } from '../../components/navigation/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { LoadingState } from '../../components/feedback/LoadingState';
import { useToast } from '../../components/feedback/Toast';
import {
  ShieldCheck,
  Mail,
  Calendar,
  Users,
  GraduationCap,
  Briefcase,
  Building2,
  BookOpen,
  Server,
  Lock,
  Activity,
} from 'lucide-react';

export const AdminProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<AdminProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  const { showToast } = useToast();

  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const data = await adminService.getProfile();
      setProfile(data);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load admin profile';
      showToast(errorMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingState message="Loading administrator profile..." />;
  }

  if (!profile) {
    return (
      <div className="p-6 text-center text-slate-500 dark:text-slate-400">
        Administrator profile information could not be loaded.
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <PageHeader
        title="Administrator Profile"
        description="System administrative credentials, security authority, and campus-wide governance metrics."
      />

      {/* Main Identity Banner Card */}
      <Card className="overflow-hidden border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="h-28 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900" />
        <CardContent className="px-6 pb-6 pt-0 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between -mt-12 mb-4 gap-4">
            <div className="flex items-end gap-4">
              <div className="w-24 h-24 rounded-2xl bg-white dark:bg-slate-900 border-4 border-white dark:border-slate-900 shadow-md flex items-center justify-center text-slate-900 dark:text-white font-bold text-3xl">
                <ShieldCheck className="w-12 h-12 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="pb-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    System Administrator
                  </h2>
                  <Badge variant="indigo">ROOT ADMIN</Badge>
                  <Badge variant="emerald">ACTIVE</Badge>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-1">
                  <span>ID: #{profile.id}</span>
                  <span>•</span>
                  <span>EduSphere Core Governance</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Lock className="w-4 h-4 text-emerald-500" />
              <span>Full System Privileges</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">Account Email</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                  {profile.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">Account Created</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {new Date(profile.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <Server className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">Environment</p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Production / Active
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Campus System Metrics */}
      <div>
        <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Campus Governance & Entity Totals
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Total Users</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{profile.totalUsers}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Students</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{profile.totalStudents}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Faculty</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{profile.totalFaculty}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Departments</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{profile.totalDepartments}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Subjects</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">{profile.totalSubjects}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Security & Access Authority */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Lock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Authority & Privileges
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5" />
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">User & Role Management</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Approve registrations, activate/suspend accounts, create HODs and faculty.</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5" />
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Academic Structure Allocation</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Maintain departments, sections, curriculum subjects, and faculty teaching assignments.</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5" />
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Audit & Security Oversight</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Inspect system-wide immutable audit trail logs and monitor real-time security events.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Server className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              System Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">Platform</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">EduSphere CampusHub V2</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">Backend Engine</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">Spring Boot 3.3.3 + JPA</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400">Database</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">MySQL 8.0</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-500 dark:text-slate-400">Authentication</span>
              <span className="font-semibold text-slate-800 dark:text-slate-200">Stateless JWT + BCrypt</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminProfilePage;
