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
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <FileText className="h-5 w-5 text-medical-teal" />
          Quick Reports
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {actions.map((action) => (
            <Button
              key={action.label}
              variant="outline"
              className="flex h-auto w-full items-center justify-start gap-3 p-4 text-left transition-all hover:bg-medical-teal/5 hover:border-medical-teal/30"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-medical-teal/10">
                <action.icon className="h-5 w-5 text-medical-teal" />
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
