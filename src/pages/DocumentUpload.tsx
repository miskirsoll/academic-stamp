import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { programs, departments } from '@/data/mockData';
import { ArrowLeft, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { DocumentType } from '@/types';

const docTypes: DocumentType[] = ['Course Specification', 'Module Guide', 'Curriculum Framework', 'Accreditation Document'];

export default function DocumentUpload() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [type, setType] = useState('');
  const [programId, setProgramId] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Document uploaded successfully! (Demo: no file actually stored)');
    navigate('/documents');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <Button variant="ghost" size="sm" onClick={() => navigate('/documents')}>
        <ArrowLeft className="mr-1 h-4 w-4" /> Back to Documents
      </Button>

      <div>
        <h1 className="text-2xl font-heading font-bold">Upload Document</h1>
        <p className="text-sm text-muted-foreground">Upload a new curriculum document for review</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Document Title</Label>
              <Input id="title" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Introduction to Programming - Course Specification" required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Document Type</Label>
                <Select value={type} onValueChange={setType} required>
                  <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    {docTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Program</Label>
                <Select value={programId} onValueChange={setProgramId} required>
                  <SelectTrigger><SelectValue placeholder="Select program" /></SelectTrigger>
                  <SelectContent>
                    {programs.filter(p => p.status === 'Active').map(p => (
                      <SelectItem key={p.id} value={p.id}>{p.name} ({p.code})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Change Summary</Label>
              <Textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Brief description of this version..." rows={3} />
            </div>

            <div className="space-y-2">
              <Label>File Upload</Label>
              <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">Drag & drop or click to upload</p>
                <p className="text-xs text-muted-foreground mt-1">Supports PDF, DOCX (max 20MB)</p>
                <Input type="file" className="hidden" accept=".pdf,.docx" />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="submit">Upload & Save as Draft</Button>
              <Button type="button" variant="outline" onClick={() => {
                toast.success('Document uploaded and submitted for review! (Demo)');
                navigate('/documents');
              }}>Upload & Submit for Review</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
