import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { PageHeader } from '../../components/navigation/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { EmptyState } from '../../components/feedback/EmptyState';
import { GraduationCap, CalendarCheck, ClipboardList, Megaphone } from 'lucide-react';

export const StudentDashboardShell: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 text-left">
      <PageHeader
        title={`Welcome, ${user?.fullName || 'Student'}`}
        description={`${user?.departmentName || user?.departmentCode || 'Engineering'} • Section ${user?.sectionName || 'A'} • Semester 1`}
      />

      {/* Summary Stat Cards (Clean Real Data/Status) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Attendance</p>
                <p className="text-lg font-bold text-slate-900 mt-0.5">—</p>
              </div>
              <div className="p-2.5 rounded-md bg-slate-50 text-slate-400">
                <CalendarCheck className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">Awaiting staff attendance upload</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">IAT Average</p>
                <p className="text-lg font-bold text-slate-900 mt-0.5">—</p>
              </div>
              <div className="p-2.5 rounded-md bg-slate-50 text-slate-400">
                <GraduationCap className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">IAT assessments pending</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Assignments</p>
                <p className="text-lg font-bold text-slate-900 mt-0.5">0 Active</p>
              </div>
              <div className="p-2.5 rounded-md bg-slate-50 text-slate-400">
                <ClipboardList className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">No pending submissions</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Predicted Score</p>
                <p className="text-sm font-semibold text-slate-600 mt-1">Pending Inputs</p>
              </div>
              <div className="p-2.5 rounded-md bg-slate-50 text-slate-400">
                <GraduationCap className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">Requires IAT, Assignment & Attendance</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Announcements</CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<Megaphone className="w-5 h-5 text-slate-400" />}
              title="No Announcements Yet"
              description="Campus, department, and class announcements published by staff will appear here."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Assignments</CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon={<ClipboardList className="w-5 h-5 text-slate-400" />}
              title="No Pending Assignments"
              description="Coursework assignments published for your enrolled subjects will be listed here with submission deadlines."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
