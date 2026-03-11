import { users, departments, getDepartmentById } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { UserRole } from '@/types';

const roleLabels: Record<UserRole, string> = {
  administrator: 'Administrator',
  curriculum_developer: 'Curriculum Developer',
  department_head: 'Department Head',
  committee_member: 'Committee Member',
  public_viewer: 'Public Viewer',
};

const roleColors: Record<UserRole, string> = {
  administrator: 'bg-primary/15 text-primary',
  curriculum_developer: 'bg-info/15 text-info',
  department_head: 'bg-warning/15 text-warning',
  committee_member: 'bg-success/15 text-success',
  public_viewer: 'bg-muted text-muted-foreground',
};

export default function UsersAdmin() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold">User Management</h1>
          <p className="text-sm text-muted-foreground">Manage system users and roles</p>
        </div>
        <Button>Add User</Button>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map(u => {
              const dept = u.departmentId ? getDepartmentById(u.departmentId) : null;
              return (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                        {u.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-medium">{u.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{u.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`${roleColors[u.role]} border-0 text-xs`}>
                      {roleLabels[u.role]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{dept?.name || '—'}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{new Date(u.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">Edit</Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
