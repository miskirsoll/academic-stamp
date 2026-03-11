import { Bell, Search } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getNotificationsForUser } from '@/data/mockData';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useNavigate } from 'react-router-dom';

const roleLabels: Record<string, string> = {
  administrator: 'Administrator',
  curriculum_developer: 'Curriculum Developer',
  department_head: 'Department Head',
  committee_member: 'Committee Member',
  public_viewer: 'Viewer',
};

export function AppHeader() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const notifications = user ? getNotificationsForUser(user.id) : [];
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="h-14 flex items-center justify-between border-b bg-card px-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger />
        <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-heading font-bold text-foreground">Curriculum Management System</span>
          <span>|</span>
          <span>Federal TVET Institute</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-[10px] flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="p-3 border-b font-medium text-sm">Notifications</div>
            <ScrollArea className="h-64">
              {notifications.length === 0 ? (
                <p className="p-4 text-sm text-muted-foreground">No notifications</p>
              ) : (
                notifications.map(n => (
                  <button
                    key={n.id}
                    onClick={() => n.documentId && navigate(`/documents/${n.documentId}`)}
                    className={`w-full text-left p-3 border-b hover:bg-muted/50 transition-colors ${!n.read ? 'bg-primary/5' : ''}`}
                  >
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{new Date(n.createdAt).toLocaleDateString()}</p>
                  </button>
                ))
              )}
            </ScrollArea>
          </PopoverContent>
        </Popover>

        {user && (
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-medium">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium leading-none">{user.name}</p>
              <p className="text-xs text-muted-foreground">{roleLabels[user.role]}</p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
