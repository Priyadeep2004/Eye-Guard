"use client";

import { FileText, Download, FileJson, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const actions = [
  {
    icon: FileText,
    label: "Generate PDF Report",
    description: "Full health analysis",
  },
  {
    icon: Download,
    label: "Export CSV Data",
    description: "Download raw data",
  },
  {
    icon: FileJson,
    label: "Export JSON",
    description: "For developers",
  },
  {
    icon: Mail,
    label: "Email Report",
    description: "Send to doctor",
  },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-3 text-base font-semibold">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10">
            <FileText className="h-4 w-4 text-brand" />
          </div>
          Quick Reports
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {actions.map((action) => (
            <Button
              key={action.label}
              variant="outline"
              className="flex h-auto w-full items-center justify-start gap-3 rounded-xl border-border p-4 text-left transition-all hover:bg-brand/5 hover:border-brand/30"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10">
                <action.icon className="h-5 w-5 text-brand" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-foreground">{action.label}</div>
                <div className="text-xs text-muted-foreground">
                  {action.description}
                </div>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
