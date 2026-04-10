import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Settings, 
  Users, 
  FileText,
  BarChart3,
  Search
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: ShieldCheck, label: "Compliance", active: false },
  { icon: AlertCircle, label: "Active Issues", active: false },
  { icon: CheckCircle2, label: "Completed", active: false },
  { icon: Clock, label: "Schedule", active: false },
  { icon: Users, label: "Departments", active: false },
  { icon: FileText, label: "Reports", active: false },
  { icon: BarChart3, label: "Analytics", active: false },
];

export function Sidebar() {
  return (
    <div className="w-64 border-r bg-card flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <ShieldCheck className="text-primary-foreground w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight">MuniComply</span>
      </div>
      
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
              item.active 
                ? "bg-primary text-primary-foreground shadow-sm" 
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
          <Settings className="w-4 h-4" />
          Settings
        </button>
        <div className="mt-4 p-3 bg-muted/50 rounded-lg border border-border/50">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">System Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-medium">All systems operational</span>
          </div>
        </div>
      </div>
    </div>
  );
}
