import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ReportsPage() {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <FileText className="w-6 h-6" />
            <span>Automated Report Generation</span>
        </CardTitle>
        <CardDescription>
          Customize and generate comprehensive reports on project progress, fund utilization, and key performance indicators.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Report Type</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select a report type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="progress">Project Progress Summary</SelectItem>
              <SelectItem value="funds">Fund Utilization Report</SelectItem>
              <SelectItem value="kpi">KPI Performance Report</SelectItem>
              <SelectItem value="agency">Agency Performance Review</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label>Date Range</Label>
           <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select a date range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Last 30 Days</SelectItem>
              <SelectItem value="quarterly">This Quarter</SelectItem>
              <SelectItem value="yearly">This Year</SelectItem>
              <SelectItem value="all">All Time</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          <Label>Include Sections</Label>
          <div className="grid grid-cols-2 gap-4">
             <div className="flex items-center space-x-2">
                <Checkbox id="summary" defaultChecked />
                <Label htmlFor="summary">Executive Summary</Label>
            </div>
             <div className="flex items-center space-x-2">
                <Checkbox id="charts" defaultChecked />
                <Label htmlFor="charts">Charts & Visualizations</Label>
            </div>
             <div className="flex items-center space-x-2">
                <Checkbox id="details" />
                <Label htmlFor="details">Detailed Data Tables</Label>
            </div>
             <div className="flex items-center space-x-2">
                <Checkbox id="risks" defaultChecked/>
                <Label htmlFor="risks">Risk Analysis</Label>
            </div>
          </div>
        </div>
        
        <div className="space-y-2">
          <Label>Format</Label>
          <Select defaultValue="pdf">
            <SelectTrigger>
              <SelectValue placeholder="Select format" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pdf">PDF</SelectItem>
              <SelectItem value="csv">CSV</SelectItem>
              <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
            </SelectContent>
          </Select>
        </div>

      </CardContent>
      <CardFooter>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Generate & Download Report
        </Button>
      </CardFooter>
    </Card>
  );
}
