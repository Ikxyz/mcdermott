"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { InvestmentTier } from "@/lib/mock-data";

interface TierEditModalProps {
  tier: InvestmentTier | null;
  open: boolean;
  onClose: () => void;
  onSave: (updatedTier: InvestmentTier) => void;
}

export function TierEditModal({ tier, open, onClose, onSave }: TierEditModalProps) {
  const [formData, setFormData] = useState<InvestmentTier | null>(tier);

  useEffect(() => {
    setFormData(tier);
  }, [tier]);

  if (!tier || !formData) return null;

  const handleSave = () => {
    if (formData) {
      onSave(formData);
      onClose();
    }
  };

  const updateFormData = (field: keyof InvestmentTier, value: string | number | boolean) => {
    setFormData(prev => prev ? { ...prev, [field]: value } : null);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Tier {tier.tier}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="minInvestment">Min Investment ($)</Label>
              <Input
                id="minInvestment"
                type="number"
                value={formData.minInvestment}
                onChange={(e) => updateFormData('minInvestment', parseInt(e.target.value))}
              />
            </div>
            <div>
              <Label htmlFor="maxInvestment">Max Investment ($)</Label>
              <Input
                id="maxInvestment"
                type="number"
                value={formData.maxInvestment}
                onChange={(e) => updateFormData('maxInvestment', parseInt(e.target.value))}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="roi">ROI Rate (%)</Label>
              <Input
                id="roi"
                type="number"
                value={parseInt(formData.roi)}
                onChange={(e) => updateFormData('roi', `${e.target.value}%`)}
              />
            </div>
            <div>
              <Label htmlFor="duration">Duration (Days)</Label>
              <Input
                id="duration"
                type="number"
                value={formData.durationDays}
                onChange={(e) => updateFormData('durationDays', parseInt(e.target.value))}
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="range">Investment Range</Label>
            <Input
              id="range"
              value={formData.range}
              onChange={(e) => updateFormData('range', e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="durationText">Duration Text</Label>
            <Input
              id="durationText"
              value={formData.duration}
              onChange={(e) => updateFormData('duration', e.target.value)}
            />
          </div>
          
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}