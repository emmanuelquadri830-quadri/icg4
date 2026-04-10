import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreHorizontal,
  ExternalLink,
  Filter
} from "lucide-react";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ComplianceChart } from "./ComplianceChart";
import { ScrollArea } from "@/components/ui/scroll-area";

const stats = [
  {
    label: "Overall Compliance",
    value: "94.2%",
    change: "+2.4%",
    trend: "up",
    icon: ShieldCheck,
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    label: "Active Issues",
    value: "12",
    change: "-3",
    trend: "up", // decreasing issues is good
    icon: AlertTriangle,
    color: "text-amber-600",
    bg: "bg-amber-50"
  },
  {
    label: "Completed (MTD)",
    value: "48",
    change: "+12",
    trend: "up",
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  },
  {
    label: "Avg. Resolution Time",
    value: "4.2d",
    change: "-0.8d",
    trend: "up",
    icon: Clock,
    color: "text-indigo-600",
    bg: "bg-indigo-50"
  }
];

const recentIssues = [
  {
    id: "CMP-402",
    title: "Water Quality Report Q1",
    department: "Public Works",
    dueDate: "Apr 15, 2026",
    status: "At Risk",
    priority: "High"
  },
  {
    id: "CMP-405",
    title: "Cybersecurity Audit",
    department: "IT Services",
    dueDate: "Apr 22, 2026",
    status: "In Progress",
    priority: "Medium"
  },
  {
    id: "CMP-408",
    title: "ADA Accessibility Review",
    department: "Planning",
    dueDate: "May 02, 2026",
    status: "Pending",
    priority: "Low"
  },
  {
    id: "CMP-410",
    title: "Zoning Ordinance Update",
    department: "Legal",
    dueDate: "Apr 12, 2026",
    status: "Overdue",
    priority: "Critical"
  }
];

const alerts = [
  {
    type: "critical",
    message: "New state regulation SB-142 requires immediate review of waste management protocols.",
    time: "2h ago"
  },
  {
    type: "warning",
    message: "Upcoming deadline for annual fire safety certifications in 5 days.",
    time: "5h ago"
  },
  {
    type: "info",
    message: "Monthly compliance report for March has been generated and is ready for review.",
    time: "1d ago"
  }
];

export function Dashboard() {
  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Compliance Overview</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back. Here's what's happening across your departments today.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" className="gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </Button>
          <Button size="sm" className="gap-2 shadow-sm">
            Generate Report
            <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="overflow-hidden border-none shadow-sm bg-card/50 backdrop-blur">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={cn("p-2 rounded-lg", stat.bg)}>
                    <stat.icon className={cn("w-5 h-5", stat.color)} />
                  </div>
                  <div className={cn(
                    "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
                    stat.trend === "up" ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                  )}>
                    {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.change}
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Area */}
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-7">
            <div>
              <CardTitle className="text-lg font-semibold">Compliance Progress</CardTitle>
              <CardDescription>Historical compliance rate across all departments</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="font-normal">Last 12 Months</Badge>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <ComplianceChart />
          </CardContent>
        </Card>

        {/* Alerts & Notifications */}
        <Card className="border-none shadow-sm flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">System Alerts</CardTitle>
            <CardDescription>Recent notifications and regulatory updates</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <ScrollArea className="h-[300px] pr-4">
              <div className="space-y-4">
                {alerts.map((alert, i) => (
                  <div key={i} className="flex gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors group">
                    <div className={cn(
                      "mt-1 w-2 h-2 rounded-full shrink-0",
                      alert.type === "critical" ? "bg-destructive" : alert.type === "warning" ? "bg-amber-500" : "bg-blue-500"
                    )} />
                    <div className="space-y-1">
                      <p className="text-sm leading-tight group-hover:text-foreground transition-colors">{alert.message}</p>
                      <p className="text-xs text-muted-foreground">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <Button variant="outline" className="w-full mt-6 text-xs h-9">
              View All Alerts
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section: Issues Table & Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle className="text-lg font-semibold">Active Compliance Items</CardTitle>
              <CardDescription>Tracking high-priority issues and upcoming deadlines</CardDescription>
            </div>
            <Button variant="link" className="text-xs">View all items</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[100px]">ID</TableHead>
                  <TableHead>Compliance Item</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentIssues.map((issue) => (
                  <TableRow key={issue.id} className="group">
                    <TableCell className="font-mono text-xs text-muted-foreground">{issue.id}</TableCell>
                    <TableCell className="font-medium">{issue.title}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{issue.department}</TableCell>
                    <TableCell className="text-sm">{issue.dueDate}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="secondary" 
                        className={cn(
                          "font-medium text-[10px] uppercase tracking-wider",
                          issue.status === "Overdue" ? "bg-rose-100 text-rose-700" :
                          issue.status === "At Risk" ? "bg-amber-100 text-amber-700" :
                          issue.status === "In Progress" ? "bg-blue-100 text-blue-700" :
                          "bg-slate-100 text-slate-700"
                        )}
                      >
                        {issue.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Departmental Health</CardTitle>
            <CardDescription>Compliance scores by department</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { name: "Public Works", score: 98 },
              { name: "IT Services", score: 84 },
              { name: "Planning", score: 92 },
              { name: "Legal", score: 76 },
              { name: "Public Safety", score: 95 }
            ].map((dept) => (
              <div key={dept.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{dept.name}</span>
                  <span className="text-muted-foreground">{dept.score}%</span>
                </div>
                <Progress value={dept.score} className="h-1.5" />
              </div>
            ))}
            <div className="pt-4 border-t mt-6">
              <div className="flex items-center gap-3 p-4 bg-muted/30 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Ready for Audit</p>
                  <p className="text-xs text-muted-foreground">System meets all 2026 requirements</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
