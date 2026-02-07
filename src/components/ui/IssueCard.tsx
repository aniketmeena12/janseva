import { cn } from "@/lib/utils";

interface IssueCardProps {
  issue: {
    id: string;
    title: string;
    category: string;
    location: string;
    date: string;
    status: "pending" | "in-progress" | "resolved";
    estimatedTime?: string;
  };
  onClick?: () => void;
}

const statusStyles = {
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  "in-progress": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  resolved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

export default function IssueCard({
  issue,
  onClick,
}: IssueCardProps) {
  const { title, category, location, date, status, estimatedTime } = issue;
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-lg border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md cursor-pointer",
        "dark:bg-slate-900 dark:border-slate-700"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-sm line-clamp-1">{title}</h3>
          <p className="text-xs text-muted-foreground mt-1">{date}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              {category}
            </span>
            <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              {location}
            </span>
          </div>
          {estimatedTime && (
            <p className="text-xs text-muted-foreground mt-2">{estimatedTime}</p>
          )}
        </div>
      </div>
      <div className="mt-3">
        <span
          className={cn(
            "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
            statusStyles[status]
          )}
        >
          {status.replace("-", " ")}
        </span>
      </div>
    </div>
  );
}
