"use client";

import { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TierEditModal } from "@/components/admin/tier-edit-modal";
import { TierCreateModal } from "@/components/admin/tier-create-modal";
import { 
  TrendingUp,
  Edit,
  Plus,
  Search,
  Power,
  PowerOff
} from "lucide-react";
import { investmentTiers, formatCurrency, InvestmentTier } from "@/lib/mock-data";

export default function AdminInvestmentTiersPage() {
  const [tiers, setTiers] = useState<InvestmentTier[]>(investmentTiers);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedTier, setSelectedTier] = useState<InvestmentTier | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleToggleStatus = (tierNumber: number) => {
    setTiers(prevTiers => 
      prevTiers.map(tier => 
        tier.tier === tierNumber 
          ? { ...tier, isActive: !tier.isActive }
          : tier
      )
    );
  };

  const handleEditTier = (tier: InvestmentTier) => {
    setSelectedTier(tier);
    setIsEditModalOpen(true);
  };

  const handleSaveTier = (updatedTier: InvestmentTier) => {
    setTiers(prevTiers =>
      prevTiers.map(tier =>
        tier.tier === updatedTier.tier ? updatedTier : tier
      )
    );
  };

  const handleCloseModal = () => {
    setIsEditModalOpen(false);
    setSelectedTier(null);
  };

  const handleCreateTier = () => {
    setIsCreateModalOpen(true);
  };

  const handleSaveNewTier = (newTier: InvestmentTier) => {
    setTiers(prevTiers => [...prevTiers, newTier]);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const filteredTiers = useMemo(() => {
    return tiers.filter(tier => {
      const matchesSearch = `Tier ${tier.tier} ${tier.range} ${tier.duration} ${tier.roi}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || 
        (statusFilter === "active" && tier.isActive) ||
        (statusFilter === "inactive" && !tier.isActive);
      return matchesSearch && matchesStatus;
    });
  }, [tiers, searchTerm, statusFilter]);

  const activeTiersCount = tiers.filter(tier => tier.isActive).length;
  const totalInvestmentCapacity = tiers
    .filter(tier => tier.isActive)
    .reduce((sum, tier) => sum + tier.maxInvestment, 0);

  return (
    <DashboardLayout userRole="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Investment Tiers Management</h1>
            <p className="text-muted-foreground">Manage investment plans, ROI rates, and tier availability.</p>
          </div>
          <Button onClick={handleCreateTier}>
            <Plus className="h-4 w-4 mr-2" />
            Create New Tier
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center space-x-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tiers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {searchTerm || statusFilter !== "all" ? "Filtered" : "Total"} Tiers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{filteredTiers.length}</div>
              {(searchTerm || statusFilter !== "all") && (
                <p className="text-xs text-muted-foreground">of {tiers.length} total</p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Tiers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeTiersCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Max Investment Capacity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(totalInvestmentCapacity)}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Highest ROI</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {Math.max(...tiers.filter(t => t.isActive).map(t => parseInt(t.roi)))}%
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Investment Tiers Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Investment Tiers</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tier</TableHead>
                  <TableHead>Investment Range</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>ROI Rate</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Min Investment</TableHead>
                  <TableHead>Max Investment</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTiers.length > 0 ? (
                  filteredTiers.map((tier) => (
                    <TableRow key={tier.tier}>
                      <TableCell className="font-medium">
                        Tier {tier.tier}
                      </TableCell>
                      <TableCell>{tier.range}</TableCell>
                      <TableCell>{tier.duration}</TableCell>
                      <TableCell className="font-medium text-green-600">{tier.roi}</TableCell>
                      <TableCell>
                        <Badge variant={tier.isActive ? "default" : "secondary"}>
                          {tier.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatCurrency(tier.minInvestment)}</TableCell>
                      <TableCell>{formatCurrency(tier.maxInvestment)}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleEditTier(tier)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleToggleStatus(tier.tier)}
                            className={tier.isActive ? "text-red-600 hover:text-red-700" : "text-green-600 hover:text-green-700"}
                          >
                            {tier.isActive ? <PowerOff className="h-4 w-4" /> : <Power className="h-4 w-4" />}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No investment tiers found matching your search criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Edit Tier Modal */}
        <TierEditModal
          tier={selectedTier}
          open={isEditModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveTier}
        />

        {/* Create Tier Modal */}
        <TierCreateModal
          open={isCreateModalOpen}
          onClose={handleCloseCreateModal}
          onSave={handleSaveNewTier}
          existingTiers={tiers}
        />
      </div>
    </DashboardLayout>
  );
}