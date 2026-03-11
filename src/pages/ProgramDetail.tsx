import { useParams, useNavigate } from 'react-router-dom';
import { getProgramById, getDepartmentById, getSemestersForProgram, getCoursesForSemester, getModulesForCourse, getUnitsForModule, getDocumentsForProgram } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatusBadge } from '@/components/StatusBadge';
import { ArrowLeft, BookOpen, ChevronDown, ChevronRight, FileText } from 'lucide-react';
import { useState } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

export default function ProgramDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const program = getProgramById(id!);

  if (!program) return <div className="p-8 text-center text-muted-foreground">Program not found</div>;

  const dept = getDepartmentById(program.departmentId);
  const semesters = getSemestersForProgram(program.id);
  const docs = getDocumentsForProgram(program.id);

  return (
    <div className="space-y-6 animate-fade-in">
      <Button variant="ghost" size="sm" onClick={() => navigate('/programs')}>
        <ArrowLeft className="mr-1 h-4 w-4" /> Back to Programs
      </Button>

      <div className="flex items-start gap-4">
        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <BookOpen className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-heading font-bold">{program.name}</h1>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="outline">{program.code}</Badge>
            <Badge variant="outline">{program.level}</Badge>
            <Badge>{program.status}</Badge>
          </div>
          <p className="text-sm text-muted-foreground mt-2">{program.description}</p>
          <p className="text-sm text-muted-foreground">Department: {dept?.name} • Duration: {program.duration}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-heading font-bold">Curriculum Structure</h2>
          {semesters.length === 0 ? (
            <p className="text-sm text-muted-foreground">No semesters defined yet.</p>
          ) : (
            semesters.map(sem => (
              <SemesterBlock key={sem.id} semesterId={sem.id} semesterName={sem.name} />
            ))
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-heading font-bold">Related Documents</h2>
          {docs.length === 0 ? (
            <p className="text-sm text-muted-foreground">No documents yet.</p>
          ) : (
            docs.map(doc => (
              <Card key={doc.id} className="cursor-pointer hover:shadow-sm transition-shadow" onClick={() => navigate(`/documents/${doc.id}`)}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium">{doc.title}</p>
                      <p className="text-xs text-muted-foreground">{doc.documentId} • v{doc.currentVersion}</p>
                    </div>
                    <StatusBadge status={doc.status} />
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function SemesterBlock({ semesterId, semesterName }: { semesterId: string; semesterName: string }) {
  const courses = getCoursesForSemester(semesterId);
  const [open, setOpen] = useState(true);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <Card>
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-muted/30 transition-colors pb-3">
            <div className="flex items-center gap-2">
              {open ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              <CardTitle className="text-base">{semesterName}</CardTitle>
              <Badge variant="secondary" className="text-xs">{courses.length} courses</Badge>
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="pt-0 space-y-3">
            {courses.map(course => (
              <CourseBlock key={course.id} courseId={course.id} course={course} />
            ))}
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}

function CourseBlock({ courseId, course }: { courseId: string; course: any }) {
  const mods = getModulesForCourse(courseId);
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div className="border rounded-lg p-3">
        <CollapsibleTrigger asChild>
          <div className="flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-2">
              {mods.length > 0 && (open ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />)}
              <div>
                <p className="text-sm font-medium">{course.title}</p>
                <p className="text-xs text-muted-foreground">{course.code} • {course.creditHours} credits • {course.contactHours}h contact</p>
              </div>
            </div>
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent>
          {mods.length > 0 && (
            <div className="mt-3 pl-5 space-y-2 border-l-2 border-border">
              {mods.map(mod => {
                const unitsData = getUnitsForModule(mod.id);
                return (
                  <div key={mod.id} className="space-y-1">
                    <p className="text-xs font-medium">{mod.title} <span className="text-muted-foreground">({mod.code} • {mod.contactHours}h)</span></p>
                    {unitsData.map(unit => (
                      <div key={unit.id} className="pl-3 text-xs text-muted-foreground">
                        • {unit.title}
                        {unit.learningOutcomes.length > 0 && (
                          <ul className="pl-3 mt-0.5">
                            {unit.learningOutcomes.map((lo, i) => (
                              <li key={i} className="text-muted-foreground/70">– {lo}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}
