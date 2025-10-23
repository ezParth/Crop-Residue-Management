import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Search, MapPin, Phone, Mail, Tractor, Building2 } from "lucide-react";
import { centres } from "../data/mockData";

export function Centres() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCentres = centres.filter((centre) => {
    const matchesSearch =
      centre.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      centre.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      centre.state.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="mb-2">Custom Hiring Centres</h1>
        <p className="text-muted-foreground">
          Manage and monitor custom hiring centres across regions
        </p>
      </div>

      {/* Search */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search centres by name, district, or state..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Centres Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCentres.map((centre) => (
          <Card key={centre.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              {/* Centre Icon */}
              <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 border">
                <Building2 className="h-16 w-16 text-secondary" />
              </div>

              {/* Centre Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="mb-1">{centre.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{centre.district}, {centre.state}</span>
                  </div>
                </div>

                {/* Machine Stats */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Tractor className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">Total Machines</span>
                    </div>
                    <p>{centre.machineCount}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Tractor className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">Active</span>
                    </div>
                    <p>{centre.activeCount}</p>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{centre.contact}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{centre.email}</span>
                  </div>
                </div>

                {/* Status Badge */}
                <div>
                  <Badge className="bg-primary text-white">
                    {Math.round((centre.activeCount / centre.machineCount) * 100)}% Utilization
                  </Badge>
                </div>

                <Button variant="outline" className="w-full">
                  View Machines
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCentres.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Building2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="mb-2">No centres found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
