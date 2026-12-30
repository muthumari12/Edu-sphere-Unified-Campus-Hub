import React, { useState, useEffect } from 'react';
import { hodService } from '../../services/hod.service';
import { HodPerformanceOverview } from '../../types/hod.types';
import { PageHeader } from '../../components/navigation/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { LoadingState } from '../../components/feedback/LoadingState';
import { EmptyState } from '../../components/feedback/EmptyState';
import { useToast } from '../../components/feedback/Toast';
import {
  BarChart3,
  TrendingUp,
  AlertTriangle,
  Users,
  BookOpen,
  Download,
  Calendar,
  Layers,
} from 'lucide-react';

export const HodPerformancePage: React.FC = () => {
  const [performance, setPerformance] = useState<HodPerformanceOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'subjects' | 'sections' | 'defaulters'>('subjects');

  const { showToast } = useToast();

  useEffect(() => {
    fetchPerformance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchPerformance = async () => {
    setLoading(true);
    try {
      const data = await hodService.getPerformanceAnalytics();
      setPerformance(data);
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load department performance analytics';
      showToast(errorMsg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const exportDefaultersToCsv = () => {
    if (!performance || !performance.defaulters || performance.defaulters.length === 0) {
      showToast('No defaulter data available to export', 'info');
      return;
    }

    const headers = ['Register Number', 'Student Name', 'Section', 'Subject Code', 'Subject Name', 'IAT 1 Score', 'IAT 2 Score', 'Attendance %'];
    const rows = performance.defaulters.map((d) => [
      `"${d.registerNumber}"`,
      `"${d.studentName}"`,
      `"${d.sectionName}"`,
      `"${d.subjectCode}"`,
      `"${d.subjectName}"`,
      d.iat1Score ?? 'N/A',
      d.iat2Score ?? 'N/A',
      d.attendancePercentage != null ? `${d.attendancePercentage}%` : 'N/A',
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${performance.departmentCode}_academic_defaulters.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Defaulters list exported to CSV', 'success');
  };

  if (loading) {
    return <LoadingState message="Aggregating department academic performance..." />;
  }

  if (!performance) {
    return (
      <EmptyState
        icon={<BarChart3 className="w-10 h-10 text-slate-400" />}
        title="No Performance Data Found"
        description="Department academic records are currently not available."
      />
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <PageHeader
        title="Department Performance Analytics"
        description={`Academic indicators, marks distribution, and attendance records for ${performance.departmentName} (${performance.departmentCode}).`}
        action={
          <Button
            variant="outline"
            onClick={exportDefaultersToCsv}
            className="flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export Defaulters CSV
          </Button>
        }
      />

      {/* Overview KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-slate-200 dark:border-slate-800">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Total Enrolled</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{performance.totalStudents}</p>
              <span className="text-xs text-slate-400">{performance.totalSubjects} Subjects</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-800">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Average IAT 1 / 2</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {performance.overallAverageIat1 != null ? `${performance.overallAverageIat1}` : 'N/A'}{' '}
                <span className="text-sm font-normal text-slate-400">/ {performance.overallAverageIat2 != null ? `${performance.overallAverageIat2}` : 'N/A'}</span>
              </p>
              <span className="text-xs text-slate-400">Max 50 marks</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-800">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Avg Attendance</p>
              <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {performance.overallAverageAttendance != null ? `${performance.overallAverageAttendance}%` : 'N/A'}
              </p>
              <span className="text-xs text-slate-400">Dept Overall</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-800">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Defaulters / At-Risk</p>
              <p className="text-2xl font-bold text-rose-600 dark:text-rose-400">
                {performance.totalDefaultersCount}
              </p>
              <span className="text-xs text-slate-400">&lt; 75% att. or &lt; 20 mark</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6">
        <button
          onClick={() => setActiveTab('subjects')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'subjects'
              ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Subject-wise Performance ({performance.subjectPerformances.length})
        </button>
        <button
          onClick={() => setActiveTab('sections')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'sections'
              ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400'
          }`}
        >
          <Layers className="w-4 h-4" />
          Section Averages ({performance.sectionPerformances.length})
        </button>
        <button
          onClick={() => setActiveTab('defaulters')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'defaulters'
              ? 'border-rose-600 text-rose-600 dark:border-rose-400 dark:text-rose-400'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          Defaulters &amp; Low Scorers ({performance.defaulters.length})
        </button>
      </div>

      {/* Tab 1: Subject Performance */}
      {activeTab === 'subjects' && (
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Curriculum Subjects Academic Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Subject</th>
                    <th className="px-6 py-3 font-semibold">Semester</th>
                    <th className="px-6 py-3 font-semibold">Students</th>
                    <th className="px-6 py-3 font-semibold">Avg IAT 1</th>
                    <th className="px-6 py-3 font-semibold">Avg IAT 2</th>
                    <th className="px-6 py-3 font-semibold">Avg Assignment</th>
                    <th className="px-6 py-3 font-semibold">Avg Attendance</th>
                    <th className="px-6 py-3 font-semibold">Pass Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {performance.subjectPerformances.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-8 text-slate-500">
                        No subject performance records found.
                      </td>
                    </tr>
                  ) : (
                    performance.subjectPerformances.map((sub) => (
                      <tr key={sub.subjectId} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                        <td className="px-6 py-4">
                          <p className="font-semibold text-slate-900 dark:text-white">{sub.subjectName}</p>
                          <span className="text-xs text-slate-400 font-mono">{sub.subjectCode}</span>
                        </td>
                        <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                          Sem {sub.semester}
                        </td>
                        <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                          {sub.totalStudents}
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                          {sub.averageIat1 != null ? `${sub.averageIat1}` : '-'}
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                          {sub.averageIat2 != null ? `${sub.averageIat2}` : '-'}
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                          {sub.averageAssignment != null ? `${sub.averageAssignment}` : '-'}
                        </td>
                        <td className="px-6 py-4 font-medium">
                          {sub.averageAttendance != null ? (
                            <span className={sub.averageAttendance >= 75 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                              {sub.averageAttendance}%
                            </span>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {sub.passPercentage != null ? (
                            <Badge variant={sub.passPercentage >= 75 ? 'emerald' : sub.passPercentage >= 50 ? 'amber' : 'rose'}>
                              {sub.passPercentage}%
                            </Badge>
                          ) : (
                            <span className="text-xs text-slate-400">N/A</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tab 2: Section Averages */}
      {activeTab === 'sections' && (
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Section-wise Comparative Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Section</th>
                    <th className="px-6 py-3 font-semibold">Student Strength</th>
                    <th className="px-6 py-3 font-semibold">Avg IAT 1 Score</th>
                    <th className="px-6 py-3 font-semibold">Avg IAT 2 Score</th>
                    <th className="px-6 py-3 font-semibold">Avg Attendance %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {performance.sectionPerformances.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-8 text-slate-500">
                        No section metrics available.
                      </td>
                    </tr>
                  ) : (
                    performance.sectionPerformances.map((sec) => (
                      <tr key={sec.sectionId} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                        <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">
                          {sec.sectionName}
                        </td>
                        <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                          {sec.studentCount} Students
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                          {sec.averageIat1 != null ? `${sec.averageIat1}` : '-'}
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                          {sec.averageIat2 != null ? `${sec.averageIat2}` : '-'}
                        </td>
                        <td className="px-6 py-4 font-medium">
                          {sec.averageAttendance != null ? (
                            <span className={sec.averageAttendance >= 75 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                              {sec.averageAttendance}%
                            </span>
                          ) : (
                            '-'
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tab 3: Defaulters */}
      {activeTab === 'defaulters' && (
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="w-5 h-5" />
              Academic Defaulters &amp; Low Attendance List
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Register No</th>
                    <th className="px-6 py-3 font-semibold">Student Name</th>
                    <th className="px-6 py-3 font-semibold">Section</th>
                    <th className="px-6 py-3 font-semibold">Subject</th>
                    <th className="px-6 py-3 font-semibold">IAT 1</th>
                    <th className="px-6 py-3 font-semibold">IAT 2</th>
                    <th className="px-6 py-3 font-semibold">Attendance</th>
                    <th className="px-6 py-3 font-semibold">Deficiency Flag</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {performance.defaulters.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="text-center py-8 text-emerald-600 dark:text-emerald-400">
                        No academic or attendance defaulters found in this department!
                      </td>
                    </tr>
                  ) : (
                    performance.defaulters.map((d, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                        <td className="px-6 py-4 font-mono font-medium text-slate-900 dark:text-white">
                          {d.registerNumber}
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                          {d.studentName}
                        </td>
                        <td className="px-6 py-4 text-slate-700 dark:text-slate-300">
                          {d.sectionName}
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white">{d.subjectCode}</p>
                          <p className="text-xs text-slate-400 truncate max-w-xs">{d.subjectName}</p>
                        </td>
                        <td className="px-6 py-4 font-medium">
                          {d.iat1Score != null ? (
                            <span className={Number(d.iat1Score) < 20 ? 'text-rose-600 font-bold' : ''}>
                              {d.iat1Score}
                            </span>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td className="px-6 py-4 font-medium">
                          {d.iat2Score != null ? (
                            <span className={Number(d.iat2Score) < 20 ? 'text-rose-600 font-bold' : ''}>
                              {d.iat2Score}
                            </span>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td className="px-6 py-4 font-medium">
                          {d.attendancePercentage != null ? (
                            <span className={Number(d.attendancePercentage) < 75 ? 'text-rose-600 font-bold' : ''}>
                              {d.attendancePercentage}%
                            </span>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {d.attendancePercentage != null && Number(d.attendancePercentage) < 75 && (
                            <Badge variant="rose" className="mr-1">Low Att.</Badge>
                          )}
                          {((d.iat1Score != null && Number(d.iat1Score) < 20) ||
                            (d.iat2Score != null && Number(d.iat2Score) < 20)) && (
                            <Badge variant="amber">Low IAT</Badge>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default HodPerformancePage;
