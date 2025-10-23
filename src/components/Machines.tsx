import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Progress } from "./ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Search, MapPin, Clock, Activity } from "lucide-react";
import { machines } from "../data/mockData";

export function Machines() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [utilizationFilter, setUtilizationFilter] = useState("all");

  const filteredMachines = machines.filter((machine) => {
    const matchesSearch =
      machine.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      machine.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      machine.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || machine.type === typeFilter;
    const matchesUtilization =
      utilizationFilter === "all" ||
      (utilizationFilter === "high" && machine.utilization >= 70) ||
      (utilizationFilter === "medium" && machine.utilization >= 40 && machine.utilization < 70) ||
      (utilizationFilter === "low" && machine.utilization < 40);
    return matchesSearch && matchesType && matchesUtilization;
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

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 70) return "text-primary";
    if (utilization >= 40) return "text-orange-500";
    return "text-red-500";
  };

  const machineTypes = [...new Set(machines.map(m => m.type))];

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="mb-2">Machines</h1>
        <p className="text-muted-foreground">
          Browse and monitor all crop residue management machines
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search machines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Machine Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {machineTypes.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={utilizationFilter} onValueChange={setUtilizationFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Utilization" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Utilization</SelectItem>
                <SelectItem value="high">High (&gt; 70%)</SelectItem>
                <SelectItem value="medium">Medium (40-70%)</SelectItem>
                <SelectItem value="low">Low (&lt; 40%)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Machine Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMachines.map((machine) => (
          <Card key={machine.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              {/* Machine Icon */}
              <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 border">
                <Activity className="h-16 w-16 text-primary" />
              </div>

              {/* Machine Info */}
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3>{machine.id}</h3>
                    <p className="text-sm text-muted-foreground">{machine.type}</p>
                  </div>
                  <Badge className={getStatusColor(machine.status)}>
                    {machine.status}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{machine.location}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Last active: {machine.lastActive}</span>
                </div>

                {/* Utilization */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Utilization</span>
                    <span className={getUtilizationColor(machine.utilization)}>
                      {machine.utilization}%
                    </span>
                  </div>
                  <Progress value={machine.utilization} className="h-2" />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 pt-3 border-t">
                  <div>
                    <p className="text-sm text-muted-foreground">Usage Hours</p>
                    <p>{machine.usageHours}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Centre</p>
                    <p className="text-sm truncate">{machine.centreName}</p>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMachines.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Activity className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="mb-2">No machines found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
