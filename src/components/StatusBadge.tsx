import { Badge } from '@/components/ui/badge';
import { DocumentStatus } from '@/types';

const statusConfig: Record<DocumentStatus, string> = {
  'Draft': 'status-draft',
  'Submitted': 'status-submitted',
  'Under Review': 'status-review',
  'Approved': 'status-approved',
  'Published': 'status-published',
  'Revision Requested': 'status-revision',
  'Rejected': 'status-rejected',
};

export function StatusBadge({ status }: { status: DocumentStatus }) {
  return (
    <Badge variant="outline" className={`${statusConfig[status]} border-0 font-medium text-xs`}>
      {status}
    </Badge>
  );
}
