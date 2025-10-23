import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Tractor, Building2, Activity, Clock, Leaf, Search } from "lucide-react";
import { machines, metrics } from "../data/mockData";

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const metricCards = [
    {
      title: "Total Machines Distributed",
      value: metrics.totalMachines,
      icon: <Tractor className="h-5 w-5" />,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "Custom Hiring Centres Active",
      value: metrics.activeCentres,
      icon: <Building2 className="h-5 w-5" />,
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    {
      title: "Machines in Use",
      value: metrics.machinesInUse,
      icon: <Activity className="h-5 w-5" />,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "Idle Machines",
      value: metrics.idleMachines,
      icon: <Clock className="h-5 w-5" />,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10"
    },
    {
      title: "Emissions Reduced (Tonnes CO₂)",
      value: `${(metrics.emissionsReduced / 1000).toFixed(0)}k`,
      icon: <Leaf className="h-5 w-5" />,
      color: "text-primary",
      bgColor: "bg-primary/10"
    }
  ];

  const filteredMachines = machines.filter((machine) => {
    const matchesSearch =
      machine.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      machine.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      machine.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = regionFilter === "all" || machine.state === regionFilter;
    const matchesStatus = statusFilter === "all" || machine.status === statusFilter;
    return matchesSearch && matchesRegion && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Use":
        return "bg-primary text-white";
      case "Idle":
        return "bg-orange-500 text-white";
      case "Maintenance":
        return "bg-red-500 text-white";
      default:
        return "bg-muted";
    }
  };

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of crop residue management system operations
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        {metricCards.map((card, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`h-10 w-10 rounded-lg ${card.bgColor} ${card.color} flex items-center justify-center`}>
                  {card.icon}
                </div>
              </div>
              <div className="mb-1">{card.value}</div>
              <p className="text-sm text-muted-foreground">{card.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Map Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Machine Distribution Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center border">
            <div className="text-center p-8">
              <div className="relative w-full max-w-2xl mx-auto">
                <svg viewBox="0 0 800 600" className="w-full h-auto">
                  {/* India Map Outline (simplified) */}
                  <path
                    d="M300,100 L450,80 L520,120 L560,180 L550,250 L520,320 L480,380 L420,420 L380,450 L320,460 L280,440 L240,400 L210,350 L200,300 L220,240 L250,180 L280,140 Z"
                    fill="currentColor"
                    className="text-primary/20"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  {/* Machine Location Markers */}
                  {machines.slice(0, 8).map((machine, i) => {
                    const x = 250 + (i % 4) * 80;
                    const y = 150 + Math.floor(i / 4) * 100;
                    return (
                      <g key={machine.id}>
                        <circle
                          cx={x}
                          cy={y}
                          r="8"
                          fill={machine.status === "In Use" ? "#2ECC71" : "#F39C12"}
                          className="animate-pulse"
                        />
                        <circle
                          cx={x}
                          cy={y}
                          r="15"
                          fill={machine.status === "In Use" ? "#2ECC71" : "#F39C12"}
                          opacity="0.3"
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
              <div className="flex items-center justify-center gap-6 mt-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-primary"></div>
                  <span className="text-sm text-muted-foreground">In Use</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-orange-500"></div>
                  <span className="text-sm text-muted-foreground">Idle</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters and Table */}
      <Card>
        <CardHeader>
          <CardTitle>Machine Status</CardTitle>
          <div className="flex flex-col md:flex-row gap-4 mt-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by ID, location, or type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={regionFilter} onValueChange={setRegionFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                <SelectItem value="Punjab">Punjab</SelectItem>
                <SelectItem value="Haryana">Haryana</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="In Use">In Use</SelectItem>
                <SelectItem value="Idle">Idle</SelectItem>
                <SelectItem value="Maintenance">Maintenance</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Machine ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Usage Hours</TableHead>
                  <TableHead>Last Active</TableHead>
                  <TableHead>Centre Name</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMachines.map((machine) => (
                  <TableRow key={machine.id}>
                    <TableCell>{machine.id}</TableCell>
                    <TableCell>{machine.type}</TableCell>
                    <TableCell>{machine.location}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(machine.status)}>
                        {machine.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{machine.usageHours}</TableCell>
                    <TableCell>{machine.lastActive}</TableCell>
                    <TableCell>{machine.centreName}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
