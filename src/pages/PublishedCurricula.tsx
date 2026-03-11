import { documents, getProgramById, getDepartmentById } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Globe, FileText, Eye } from 'lucide-react';

export default function PublishedCurricula() {
  const navigate = useNavigate();
  const published = documents.filter(d => d.status === 'Published' || d.status === 'Approved');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <Globe className="h-6 w-6 text-primary" />
        <div>
          <h1 className="text-2xl font-heading font-bold">Published Curricula</h1>
          <p className="text-sm text-muted-foreground">Officially approved and published curriculum documents</p>
        </div>
      </div>

      {published.length === 0 ? (
        <p className="text-muted-foreground">No published documents yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {published.map(doc => {
            const program = getProgramById(doc.programId);
            const dept = getDepartmentById(doc.departmentId);
            return (
              <Card key={doc.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
                      <FileText className="h-5 w-5 text-success" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm">{doc.title}</h3>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                        <Badge variant="outline" className="text-xs font-mono">{doc.documentId}</Badge>
                        <Badge variant="secondary" className="text-xs">{program?.code}</Badge>
                        <Badge variant="secondary" className="text-xs">{dept?.name}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Version {doc.currentVersion} • {doc.type} • Updated {new Date(doc.updatedAt).toLocaleDateString()}
                      </p>
                      <Button variant="outline" size="sm" className="mt-3" onClick={() => navigate(`/documents/${doc.id}`)}>
                        <Eye className="mr-1 h-3 w-3" /> View Document
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
