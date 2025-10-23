import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Download, FileText, Calendar, Filter } from "lucide-react";
import { useState } from "react";

export function Reports() {
  const [reportType, setReportType] = useState("all");
  const [dateRange, setDateRange] = useState("last-month");

  const reports = [
    {
      id: "R001",
      title: "Machine Utilization Report",
      description: "Comprehensive analysis of machine usage across all centres",
      type: "Utilization",
      date: "October 2025",
      status: "Ready",
      size: "2.4 MB"
    },
    {
      id: "R002",
      title: "Idle Machine Analysis",
      description: "Detailed report on underutilized and idle machines",
      type: "Performance",
      date: "October 2025",
      status: "Ready",
      size: "1.8 MB"
    },
    {
      id: "R003",
      title: "Centre-wise Performance",
      description: "Performance metrics for each custom hiring centre",
      type: "Centre",
      date: "September 2025",
      status: "Ready",
      size: "3.1 MB"
    },
    {
      id: "R004",
      title: "Environmental Impact Report",
      description: "CO₂ emissions reduction and environmental benefits analysis",
      type: "Environmental",
      date: "Q3 2025",
      status: "Ready",
      size: "2.9 MB"
    },
    {
      id: "R005",
      title: "Regional Distribution Analysis",
      description: "State-wise machine distribution and utilization patterns",
      type: "Regional",
      date: "October 2025",
      status: "Ready",
      size: "2.2 MB"
    },
    {
      id: "R006",
      title: "Maintenance Schedule Report",
      description: "Upcoming maintenance schedules and service records",
      type: "Maintenance",
      date: "October 2025",
      status: "Ready",
      size: "1.5 MB"
    }
  ];

  const filteredReports = reports.filter(report =>
    reportType === "all" || report.type === reportType
  );

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="mb-2">Reports</h1>
        <p className="text-muted-foreground">
          Generate and download comprehensive reports for analysis
        </p>
      </div>

      {/* Generate Report Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Generate New Report</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <Select defaultValue="utilization">
              <SelectTrigger>
                <FileText className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Report Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="utilization">Machine Utilization</SelectItem>
                <SelectItem value="idle">Idle Machine List</SelectItem>
                <SelectItem value="centre">Centre Performance</SelectItem>
                <SelectItem value="environmental">Environmental Impact</SelectItem>
                <SelectItem value="regional">Regional Analysis</SelectItem>
                <SelectItem value="maintenance">Maintenance Report</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="last-month">
              <SelectTrigger>
                <Calendar className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Date Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last-week">Last Week</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                <SelectItem value="last-year">Last Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="pdf">
              <SelectTrigger>
                <Download className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="excel">Excel</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full md:w-auto bg-primary hover:bg-primary/90">
            <Download className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Utilization">Utilization</SelectItem>
                <SelectItem value="Performance">Performance</SelectItem>
                <SelectItem value="Centre">Centre</SelectItem>
                <SelectItem value="Environmental">Environmental</SelectItem>
                <SelectItem value="Regional">Regional</SelectItem>
                <SelectItem value="Maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Calendar className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Date range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last-week">Last Week</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                <SelectItem value="last-year">Last Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Available Reports */}
      <div className="space-y-4">
        <h2>Available Reports</h2>
        <div className="grid gap-4">
          {filteredReports.map((report) => (
            <Card key={report.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <h3 className="mb-1">{report.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {report.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 items-center text-sm text-muted-foreground">
                          <Badge variant="outline">{report.type}</Badge>
                          <span>•</span>
                          <span>{report.date}</span>
                          <span>•</span>
                          <span>{report.size}</span>
                          <Badge className="bg-primary text-white ml-2">{report.status}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      PDF
                    </Button>
                    <Button variant="outline" size="sm">
                      CSV
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
