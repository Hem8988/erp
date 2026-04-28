import AuthenticatedLayout from "@/layouts/authenticated-layout";
import { Head, usePage, router } from "@inertiajs/react";
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, PieChart } from '@/components/charts';
import { FolderKanban, CheckSquare, Bug, Users, UserCheck } from 'lucide-react';

interface Task {
    id: number;
    title: string;
    priority: string;
    project: string;
    stage: string;
    stage_color?: string;
    assignee: string;
    created_at: string;
    is_completed: boolean;
}

interface ChartData {
    name: string;
    value: number;
    color?: string;
}

interface TeamMember {
    name: string;
    total_tasks: number;
    completed_tasks: number;
    completion_rate: number;
}

interface CompanyDashboardProps {
    stats: {
        total_projects: number;
        total_tasks: number;
        total_bugs: number;
        total_users: number;
        total_clients: number;
        completed_tasks: number;
        completion_rate: number;
        overdue_projects: number;
    };
    recentTasks: Task[];
    projectStatus: ChartData[];
    taskPriority: ChartData[];
    teamPerformance: TeamMember[];
    monthlyProgress: Array<{ month: string; created: number; completed: number }>;
    bugStats: { open: number; resolved: number };
}

export default function CompanyDashboard() {
    const { t } = useTranslation();
    const { stats, recentTasks, projectStatus, taskPriority, teamPerformance, monthlyProgress, bugStats } = usePage<CompanyDashboardProps>().props;

    const getPriorityColor = (priority: string) => {
        switch (priority.toLowerCase()) {
            case 'high': return 'bg-red-500 text-white';
            case 'medium': return 'bg-yellow-500 text-white';
            case 'low': return 'bg-green-500 text-white';
            default: return 'bg-gray-500 text-white';
        }
    };

    const getStageColor = (stage: string) => {
        switch (stage.toLowerCase()) {
            case 'done': return 'bg-green-100 text-green-800';
            case 'in progress': return 'bg-blue-100 text-blue-800';
            case 'review': return 'bg-purple-100 text-purple-800';
            case 'todo': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const StatCard = ({ title, value, subtitle, icon: Icon }: any) => {
        return (
            <Card className="relative overflow-hidden glass-card border-l-4 border-l-[#03A5A0]">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</CardTitle>
                    {Icon && <Icon className="h-5 w-5 text-[#03A5A0]" />}
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
                    {subtitle && (
                        <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">{subtitle}</p>
                    )}
                </CardContent>
            </Card>
        );
    };

    return (
        <AuthenticatedLayout
            breadcrumbs={[{ label: t('Project Dashboard') }]}
            pageTitle={t('Project Dashboard')}
        >
            <Head title={t('Project Dashboard')} />

            <div className="space-y-6">
                {/* Company Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                    <div onClick={() => router.get(route('project.index'))} className="cursor-pointer">
                        <StatCard
                            title={t('Total Projects')}
                            value={stats.total_projects}
                            subtitle={stats.overdue_projects > 0 ? `${stats.overdue_projects} overdue` : 'All on track'}
                            icon={FolderKanban}
                        />
                    </div>
                    <div onClick={() => router.get(route('project.tasks.index'))} className="cursor-pointer">
                        <StatCard
                            title={t('Task Completion')}
                            value={`${stats.completion_rate}%`}
                            subtitle={`${stats.completed_tasks}/${stats.total_tasks} completed`}
                            icon={CheckSquare}
                        />
                    </div>
                    <div onClick={() => router.get(route('project.bugs.index'))} className="cursor-pointer">
                        <StatCard
                            title={t('Active Bugs')}
                            value={bugStats.open}
                            subtitle={`${bugStats.resolved} resolved`}
                            icon={Bug}
                        />
                    </div>
                    <div onClick={() => router.get(route('users.index'))} className="cursor-pointer">
                        <StatCard
                            title={t('Team Members')}
                            value={stats.total_users}
                            subtitle="Staff members"
                            icon={Users}
                        />
                    </div>
                    <div className="cursor-pointer">
                        <StatCard
                            title={t('Total Clients')}
                            value={stats.total_clients}
                            subtitle="Active clients"
                            icon={UserCheck}
                        />
                    </div>
                </div>

                {/* Company Progress Overview */}
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="text-lg font-bold">{t('Company Monthly Progress')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <LineChart
                            data={monthlyProgress}
                            height={300}
                            showTooltip={true}
                            showGrid={true}
                            lines={[
                                { dataKey: 'created', color: '#03A5A0', name: 'Tasks Created' },
                                { dataKey: 'completed', color: '#10b77f', name: 'Tasks Completed' }
                            ]}
                            xAxisKey="month"
                            showLegend={true}
                        />
                    </CardContent>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Project Status Distribution */}
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold">{t('Project Status')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <PieChart
                                    data={projectStatus.filter(item => item.value > 0)}
                                    dataKey="value"
                                    nameKey="name"
                                    height={200}
                                    donut={true}
                                    showTooltip={true}
                                />
                                <div className="space-y-2">
                                    {projectStatus.filter(item => item.value > 0).map((item, index) => (
                                        <div key={index} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-900 rounded-xl">
                                            <div className="flex items-center gap-2">
                                                <div
                                                    className="w-3 h-3 rounded-full"
                                                    style={{ backgroundColor: item.color }}
                                                ></div>
                                                <span className="text-sm font-medium">{item.name}</span>
                                            </div>
                                            <span className="text-base font-bold">{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Task Priority Distribution */}
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold">{t('Task Priority')}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <PieChart
                                    data={taskPriority.filter(item => item.value > 0)}
                                    dataKey="value"
                                    nameKey="name"
                                    height={200}
                                    donut={true}
                                    showTooltip={true}
                                />
                                <div className="space-y-2">
                                    {taskPriority.filter(item => item.value > 0).map((item, index) => (
                                        <div key={index} className="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-900 rounded-xl">
                                            <div className="flex items-center gap-2">
                                                <div
                                                    className="w-3 h-3 rounded-full"
                                                    style={{ backgroundColor: item.color }}
                                                ></div>
                                                <span className="text-sm font-medium">{item.name}</span>
                                            </div>
                                            <span className="text-base font-bold">{item.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Team Performance */}
                    <Card className="glass-card">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold">{t('Team Performance')}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {teamPerformance.slice(0, 5).map((member, index) => (
                                <div key={index} className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">{member.name}</span>
                                        <span className="text-muted-foreground">
                                            {member.completed_tasks}/{member.total_tasks}
                                        </span>
                                    </div>
                                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                                        <div className="bg-[#03A5A0] h-2 rounded-full shadow-[0_0_8px_rgba(3,165,160,0.4)]" style={{width: `${member.completion_rate}%`}}></div>
                                    </div>
                                    <div className="text-xs text-muted-foreground text-right">
                                        {member.completion_rate}% {t('completed')}
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Company Tasks */}
                <Card className="glass-card">
                    <CardHeader>
                        <CardTitle className="text-lg font-bold">{t('Recent Company Tasks')}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                            {stats.completed_tasks} {t('of')} {stats.total_tasks} {t('tasks completed across all projects')}
                        </p>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            {recentTasks.map((task) => (
                                <div key={task.id} className="border rounded-lg p-4 space-y-3">
                                    <div className="flex items-start justify-between">
                                        <h4 className="font-medium text-sm truncate">{task.title}</h4>
                                        {task.is_completed && (
                                            <span className="text-green-500 text-xs">✓</span>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-xs">
                                            <span className="text-muted-foreground">{t('Priority')}:</span>
                                            <Badge size="sm" className={`${getPriorityColor(task.priority)} hover:!bg-current hover:!text-current pointer-events-none`}>
                                                {task.priority}
                                            </Badge>
                                        </div>
                                        <div className="flex justify-between text-xs">
                                            <span className="text-muted-foreground">{t('Stage')}:</span>
                                            <Badge
                                                size="sm"
                                                variant="secondary"
                                                className={!task.stage_color ? getStageColor(task.stage) : ''}
                                                style={task.stage_color ? { backgroundColor: task.stage_color, color: '#fff' } : {}}
                                            >
                                                {task.stage}
                                            </Badge>
                                        </div>
                                        <div className="flex justify-between text-xs">
                                            <span className="text-muted-foreground">{t('Assignee')}:</span>
                                            <span className="font-medium">{task.assignee}</span>
                                        </div>
                                        <div className="flex justify-between text-xs">
                                            <span className="text-muted-foreground">{t('Project')}:</span>
                                            <span className="font-medium truncate">{task.project}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
