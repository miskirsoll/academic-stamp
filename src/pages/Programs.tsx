import { programs, getDepartmentById, getDocumentsForProgram } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowRight, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export default function Programs() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filtered = programs.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold">Programs</h1>
          <p className="text-sm text-muted-foreground">Manage academic programs and curriculum structures</p>
        </div>
      </div>

      <Input placeholder="Search programs..." value={search} onChange={e => setSearch(e.target.value)} className="max-w-sm" />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(program => {
          const dept = getDepartmentById(program.departmentId);
          const docs = getDocumentsForProgram(program.id);
          return (
            <Card key={program.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate(`/programs/${program.id}`)}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                      <BookOpen className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base leading-tight">{program.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">{program.code}</p>
                    </div>
                  </div>
                  <Badge variant={program.status === 'Active' ? 'default' : 'secondary'} className="text-xs">
                    {program.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Level</span>
                    <span className="font-medium text-foreground">{program.level}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Department</span>
                    <span className="font-medium text-foreground">{dept?.name}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Duration</span>
                    <span className="font-medium text-foreground">{program.duration}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Documents</span>
                    <span className="font-medium text-foreground flex items-center gap-1"><FileText className="h-3 w-3" />{docs.length}</span>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="w-full mt-3 text-primary">
                  View Details <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
