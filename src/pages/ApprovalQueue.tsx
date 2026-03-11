import { documents, getProgramById, getUserById } from '@/data/mockData';
import { StatusBadge } from '@/components/StatusBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { CheckCircle, Clock, Eye } from 'lucide-react';

export default function ApprovalQueue() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const pendingDocs = documents.filter(d =>
    d.status === 'Submitted' || d.status === 'Under Review'
  );

  const recentActions = documents.filter(d =>
    d.status === 'Approved' || d.status === 'Rejected' || d.status === 'Revision Requested'
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-heading font-bold">Approval Queue</h1>
        <p className="text-sm text-muted-foreground">Review and approve pending curriculum documents</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-warning/20 bg-warning/5">
          <CardContent className="p-4 flex items-center gap-3">
            <Clock className="h-8 w-8 text-warning" />
            <div>
              <p className="text-2xl font-bold">{pendingDocs.length}</p>
              <p className="text-sm text-muted-foreground">Pending Review</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-success/20 bg-success/5">
          <CardContent className="p-4 flex items-center gap-3">
            <CheckCircle className="h-8 w-8 text-success" />
            <div>
              <p className="text-2xl font-bold">{documents.filter(d => d.status === 'Approved' || d.status === 'Published').length}</p>
              <p className="text-sm text-muted-foreground">Approved</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <Eye className="h-8 w-8 text-muted-foreground" />
            <div>
              <p className="text-2xl font-bold">{documents.length}</p>
              <p className="text-sm text-muted-foreground">Total Documents</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pending Review</CardTitle>
        </CardHeader>
        <CardContent>
          {pendingDocs.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4">No documents pending review</p>
          ) : (
            <div className="space-y-3">
              {pendingDocs.map(doc => {
                const program = getProgramById(doc.programId);
                const submitter = getUserById(doc.submittedBy);
                return (
                  <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/30 transition-colors">
                    <div>
                      <p className="font-medium text-sm">{doc.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="font-mono text-xs">{doc.documentId}</Badge>
                        <span className="text-xs text-muted-foreground">{program?.code}</span>
                        <span className="text-xs text-muted-foreground">by {submitter?.name}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={doc.status} />
                      <Button size="sm" onClick={() => navigate(`/documents/${doc.id}`)}>Review</Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActions.map(doc => (
              <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="text-sm font-medium">{doc.title}</p>
                  <p className="text-xs text-muted-foreground">{doc.documentId} • Updated {new Date(doc.updatedAt).toLocaleDateString()}</p>
                </div>
                <StatusBadge status={doc.status} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
