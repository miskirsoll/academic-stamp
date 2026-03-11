import { useAuth } from '@/contexts/AuthContext';
import { DashboardCard } from '@/components/DashboardCard';
import { StatusBadge } from '@/components/StatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { documents, programs, getNotificationsForUser, getDepartmentById } from '@/data/mockData';
import { FileText, BookOpen, CheckSquare, Clock, AlertTriangle, CheckCircle, Send, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DocumentStatus } from '@/types';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const notifications = user ? getNotificationsForUser(user.id) : [];

  const statusCounts = documents.reduce((acc, d) => {
    acc[d.status] = (acc[d.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pendingReview = documents.filter(d => d.status === 'Submitted' || d.status === 'Under Review');
  const recentlyApproved = documents.filter(d => d.status === 'Approved' || d.status === 'Published').slice(0, 3);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-heading font-bold">Dashboard</h1>
        <p className="text-muted-foreground text-sm">Welcome back, {user?.name}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard title="Total Programs" value={programs.length} subtitle="Active programs" icon={BookOpen} variant="primary" />
        <DashboardCard title="Total Documents" value={documents.length} subtitle="All statuses" icon={FileText} variant="info" />
        <DashboardCard title="Pending Review" value={pendingReview.length} subtitle="Awaiting action" icon={Clock} variant="warning" />
        <DashboardCard title="Approved" value={(statusCounts['Approved'] || 0) + (statusCounts['Published'] || 0)} subtitle="Ready / published" icon={CheckCircle} variant="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Document Status Overview</CardTitle>
            <Button variant="outline" size="sm" onClick={() => navigate('/documents')}>View All</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {documents.slice(0, 6).map(doc => (
                <button key={doc.id} onClick={() => navigate(`/documents/${doc.id}`)} className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors text-left">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{doc.title}</p>
                    <p className="text-xs text-muted-foreground">{doc.documentId} • {doc.type}</p>
                  </div>
                  <StatusBadge status={doc.status} />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              <Button variant="outline" size="sm" className="justify-start" onClick={() => navigate('/programs')}>
                <BookOpen className="mr-2 h-4 w-4" /> View Programs
              </Button>
              <Button variant="outline" size="sm" className="justify-start" onClick={() => navigate('/documents/upload')}>
                <Send className="mr-2 h-4 w-4" /> Upload Document
              </Button>
              <Button variant="outline" size="sm" className="justify-start" onClick={() => navigate('/approvals')}>
                <CheckSquare className="mr-2 h-4 w-4" /> Approval Queue
              </Button>
              <Button variant="outline" size="sm" className="justify-start" onClick={() => navigate('/published')}>
                <Eye className="mr-2 h-4 w-4" /> Published Curricula
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Status Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {(['Draft', 'Submitted', 'Under Review', 'Approved', 'Published', 'Revision Requested', 'Rejected'] as DocumentStatus[]).map(status => (
                <div key={status} className="flex items-center justify-between text-sm">
                  <StatusBadge status={status} />
                  <span className="font-medium">{statusCounts[status] || 0}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
