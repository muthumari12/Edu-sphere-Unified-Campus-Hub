import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { PageHeader } from '../../components/navigation/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { EmptyState } from '../../components/feedback/EmptyState';
import { BookOpen, Users, CalendarCheck, ClipboardCheck, FileSpreadsheet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

export const StaffDashboardShell: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 text-left">
      <PageHeader
        title={`Faculty Dashboard – ${user?.fullName || 'Faculty'}`}
        description={`${user?.departmentName || user?.departmentCode || 'Department'} • Faculty ID: ${user?.employeeId || 'N/A'}`}
        action={
          <Link to="/staff/excel">
            <Button variant="outline" size="sm">
              <FileSpreadsheet className="w-4 h-4 mr-1.5 text-brand-600" />
              Excel Data Import
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Assigned Classes</p>
                <p className="text-xl font-bold text-slate-900 mt-0.5">1</p>
              </div>
              <div className="p-2.5 rounded-md bg-brand-50 text-brand-600">
                <BookOpen className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[10px] text-slate-500 mt-2">Active teaching assignments</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Students Managed</p>
                <p className="text-xl font-bold text-slate-900 mt-0.5">—</p>
              </div>
              <div className="p-2.5 rounded-md bg-slate-50 text-slate-400">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">In assigned cohorts</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Pending Attendance</p>
                <p className="text-xl font-bold text-amber-600 mt-0.5">0</p>
              </div>
              <div className="p-2.5 rounded-md bg-amber-50 text-amber-600">
                <CalendarCheck className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[10px] text-slate-500 mt-2">All sessions updated</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Pending Evaluations</p>
                <p className="text-xl font-bold text-slate-900 mt-0.5">0</p>
              </div>
              <div className="p-2.5 rounded-md bg-slate-50 text-slate-400">
                <ClipboardCheck className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">Assignments and submissions</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Assigned Teaching Subjects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900">CS8101</span>
                  <span className="text-xs text-slate-700">Programming in Java</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">CSE • Section A • Semester 1 (2026-2027)</p>
              </div>
              <Link to="/staff/classes">
                <Button variant="outline" size="sm">Manage</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Classroom Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState
              title="No Recent Submissions"
              description="Student submissions and classroom interactions will be logged here."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
