import { Check, X, RotateCcw, Send, Clock } from 'lucide-react';
import { WorkflowStep } from '@/types';

const actionIcons = {
  approve: <Check className="h-4 w-4 text-success" />,
  reject: <X className="h-4 w-4 text-destructive" />,
  revision: <RotateCcw className="h-4 w-4 text-warning" />,
  submit: <Send className="h-4 w-4 text-info" />,
  pending: <Clock className="h-4 w-4 text-muted-foreground" />,
};

export function WorkflowTimeline({ steps }: { steps: WorkflowStep[] }) {
  return (
    <div className="space-y-0">
      {steps.map((step, i) => (
        <div key={step.id} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 ${
              step.action === 'pending' ? 'border-muted bg-muted' :
              step.action === 'approve' || step.action === 'submit' ? 'border-success/30 bg-success/10' :
              step.action === 'reject' ? 'border-destructive/30 bg-destructive/10' :
              'border-warning/30 bg-warning/10'
            }`}>
              {actionIcons[step.action]}
            </div>
            {i < steps.length - 1 && <div className="w-0.5 h-12 bg-border" />}
          </div>
          <div className="pb-6">
            <p className="font-medium text-sm">{step.stageName}</p>
            {step.action !== 'pending' ? (
              <>
                <p className="text-xs text-muted-foreground">
                  {step.actorName} • {step.timestamp ? new Date(step.timestamp).toLocaleDateString() : ''}
                </p>
                {step.comment && <p className="text-xs text-muted-foreground mt-1 italic">"{step.comment}"</p>}
              </>
            ) : (
              <p className="text-xs text-muted-foreground">Pending</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
