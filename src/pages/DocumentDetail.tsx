import { useParams, useNavigate } from 'react-router-dom';
import { getDocumentById, getDocumentVersions, getWorkflowForDocument, getWorkflowStepsForInstance, getApprovalLogsForDocument, getStampForDocument, getProgramById, getDepartmentById, getUserById } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatusBadge } from '@/components/StatusBadge';
import { WorkflowTimeline } from '@/components/WorkflowTimeline';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Download, Eye, FileText, Shield, ExternalLink, CheckCircle, XCircle, RotateCcw, QrCode } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { toast } from 'sonner';

export default function DocumentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, hasRole } = useAuth();
  const [comment, setComment] = useState('');

  const doc = getDocumentById(id!);
  if (!doc) return <div className="p-8 text-center text-muted-foreground">Document not found</div>;

  const versions = getDocumentVersions(doc.id);
  const workflow = getWorkflowForDocument(doc.id);
  const workflowSteps = workflow ? getWorkflowStepsForInstance(workflow.id) : [];
  const logs = getApprovalLogsForDocument(doc.id);
  const stamp = getStampForDocument(doc.id);
  const program = getProgramById(doc.programId);
  const dept = getDepartmentById(doc.departmentId);
  const submitter = getUserById(doc.submittedBy);

  const canApprove = hasRole(['department_head', 'committee_member', 'administrator']) &&
    (doc.status === 'Submitted' || doc.status === 'Under Review');

  const handleAction = (action: string) => {
    toast.success(`Document ${action}. (Demo: no actual changes persisted)`);
    setComment('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <Button variant="ghost" size="sm" onClick={() => navigate('/documents')}>
        <ArrowLeft className="mr-1 h-4 w-4" /> Back to Documents
      </Button>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main content */}
        <div className="flex-1 space-y-6 min-w-0">
          <div>
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <h1 className="text-xl font-heading font-bold">{doc.title}</h1>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <Badge variant="outline" className="font-mono text-xs">{doc.documentId}</Badge>
                  <StatusBadge status={doc.status} />
                  <Badge variant="secondary">v{doc.currentVersion}</Badge>
                  <Badge variant="secondary">{doc.type}</Badge>
                </div>
              </div>
            </div>
          </div>

          <Tabs defaultValue="details">
            <TabsList>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="versions">Versions ({versions.length})</TabsTrigger>
              <TabsTrigger value="audit">Audit Log ({logs.length})</TabsTrigger>
              {stamp && <TabsTrigger value="stamp">Approved Stamp</TabsTrigger>}
            </TabsList>

            <TabsContent value="details" className="space-y-4">
              <Card>
                <CardHeader><CardTitle className="text-base">Document Metadata</CardTitle></CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="text-muted-foreground">Program:</span> <span className="font-medium">{program?.name}</span></div>
                  <div><span className="text-muted-foreground">Department:</span> <span className="font-medium">{dept?.name}</span></div>
                  <div><span className="text-muted-foreground">Submitted By:</span> <span className="font-medium">{submitter?.name}</span></div>
                  <div><span className="text-muted-foreground">Created:</span> <span className="font-medium">{new Date(doc.createdAt).toLocaleDateString()}</span></div>
                  <div><span className="text-muted-foreground">Last Updated:</span> <span className="font-medium">{new Date(doc.updatedAt).toLocaleDateString()}</span></div>
                  <div><span className="text-muted-foreground">Type:</span> <span className="font-medium">{doc.type}</span></div>
                </CardContent>
              </Card>

              {/* Document Preview Mock */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-base">Document Preview</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm"><Eye className="mr-1 h-3 w-3" /> Preview</Button>
                    <Button variant="outline" size="sm"><Download className="mr-1 h-3 w-3" /> Download</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg bg-muted/30 h-64 flex items-center justify-center">
                    <div className="text-center text-muted-foreground">
                      <FileText className="h-12 w-12 mx-auto mb-2 opacity-40" />
                      <p className="text-sm">PDF Preview Placeholder</p>
                      <p className="text-xs">{versions[versions.length - 1]?.fileName || 'No file'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="versions">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    {versions.sort((a, b) => b.versionNumber - a.versionNumber).map(v => (
                      <div key={v.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">v{v.versionNumber}</Badge>
                            <span className="text-sm font-medium">{v.fileName}</span>
                            <Badge variant="secondary" className="text-xs uppercase">{v.fileType}</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">{v.changeSummary}</p>
                          <p className="text-xs text-muted-foreground">Uploaded by {getUserById(v.uploadedBy)?.name} on {new Date(v.uploadedAt).toLocaleDateString()}</p>
                        </div>
                        <Button variant="ghost" size="sm"><Download className="h-4 w-4" /></Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="audit">
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    {logs.map(log => (
                      <div key={log.id} className="flex gap-3 p-3 border rounded-lg">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-xs font-medium text-primary">
                          {log.actorName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{log.actorName}</span>
                            <Badge variant="outline" className="text-xs capitalize">{log.action}</Badge>
                          </div>
                          {log.comment && <p className="text-sm text-muted-foreground mt-1">{log.comment}</p>}
                          <p className="text-xs text-muted-foreground mt-0.5">{new Date(log.timestamp).toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {stamp && (
              <TabsContent value="stamp">
                <Card className="border-success/30 bg-success/5">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Shield className="h-5 w-5 text-success" /> Approved Document Stamp
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border rounded-lg p-6 bg-card text-center space-y-3">
                      <div className="border-4 border-success/30 rounded-xl inline-block px-8 py-4">
                        <p className="font-heading font-bold text-lg text-success">OFFICIALLY APPROVED</p>
                        <p className="font-bold mt-1">{stamp.institutionName}</p>
                        <p className="text-sm text-muted-foreground">Authority: {stamp.authority}</p>
                        <p className="text-sm text-muted-foreground">Date: {new Date(stamp.approvalDate).toLocaleDateString()}</p>
                        <p className="text-sm font-mono text-muted-foreground">Doc ID: {doc.documentId}</p>
                        <div className="mt-3 flex items-center justify-center gap-2">
                          <QrCode className="h-8 w-8 text-muted-foreground" />
                          <div className="text-left">
                            <p className="text-xs font-medium">Verification Code</p>
                            <p className="text-xs font-mono text-primary">{stamp.verificationCode}</p>
                          </div>
                        </div>
                        <p className="text-[10px] text-muted-foreground mt-2">Digital Signature Placeholder</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm"><Download className="mr-1 h-3 w-3" /> Original Document</Button>
                      <Button size="sm" className="bg-success hover:bg-success/90 text-success-foreground"><Download className="mr-1 h-3 w-3" /> Stamped Document</Button>
                      <Button variant="outline" size="sm" onClick={() => navigate(`/verify/${stamp.verificationCode}`)}>
                        <ExternalLink className="mr-1 h-3 w-3" /> Verify
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            )}
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-80 space-y-4 shrink-0">
          {/* Workflow */}
          <Card>
            <CardHeader><CardTitle className="text-base">Approval Workflow</CardTitle></CardHeader>
            <CardContent>
              {workflowSteps.length > 0 ? (
                <WorkflowTimeline steps={workflowSteps} />
              ) : (
                <p className="text-sm text-muted-foreground">No workflow started</p>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          {canApprove && (
            <Card>
              <CardHeader><CardTitle className="text-base">Review Actions</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <Textarea placeholder="Add a comment..." value={comment} onChange={e => setComment(e.target.value)} className="text-sm" rows={3} />
                <div className="flex flex-col gap-2">
                  <Button className="bg-success hover:bg-success/90 text-success-foreground" onClick={() => handleAction('approved')}>
                    <CheckCircle className="mr-2 h-4 w-4" /> Approve
                  </Button>
                  <Button variant="outline" onClick={() => handleAction('revision requested')}>
                    <RotateCcw className="mr-2 h-4 w-4" /> Request Revision
                  </Button>
                  <Button variant="destructive" onClick={() => handleAction('rejected')}>
                    <XCircle className="mr-2 h-4 w-4" /> Reject
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
