import { AlertTriangle, CheckCircle2, Clock, Layers, UserCheck } from 'lucide-react';

import { ProjectAnalyticsResponseType } from '@/features/projects/api/use-get-project-analytics';

import { AnalyticsCard } from './analytics-card';

export const Analytics = ({ data }: ProjectAnalyticsResponseType) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <AnalyticsCard
        title="Total Tasks"
        value={data.taskCount}
        variant={data.taskDifference >= 0 ? 'up' : 'down'}
        increaseValue={data.taskDifference}
        icon={Layers}
        iconBgClass="bg-blue-50"
        iconColorClass="text-[#185FA5]"
      />

      <AnalyticsCard
        title="Assigned"
        value={data.assignedTaskCount}
        variant={data.assignedTaskDifference >= 0 ? 'up' : 'down'}
        increaseValue={data.assignedTaskDifference}
        icon={UserCheck}
        iconBgClass="bg-indigo-50"
        iconColorClass="text-indigo-600"
      />

      <AnalyticsCard
        title="Completed"
        value={data.completedTaskCount}
        variant={data.completedTaskDifference >= 0 ? 'up' : 'down'}
        increaseValue={data.completedTaskDifference}
        icon={CheckCircle2}
        iconBgClass="bg-emerald-50"
        iconColorClass="text-emerald-600"
      />

      <AnalyticsCard
        title="Overdue"
        value={data.overdueTaskCount}
        variant={data.overdueTaskDifference <= 0 ? 'up' : 'down'}
        increaseValue={data.overdueTaskDifference}
        icon={AlertTriangle}
        iconBgClass="bg-orange-50"
        iconColorClass="text-[#D85A30]"
      />

      <AnalyticsCard
        title="Incomplete"
        value={data.incompleteTaskCount}
        variant={data.incompleteTaskDifference <= 0 ? 'up' : 'down'}
        increaseValue={data.incompleteTaskDifference}
        icon={Clock}
        iconBgClass="bg-amber-50"
        iconColorClass="text-amber-600"
      />
    </div>
  );
};
