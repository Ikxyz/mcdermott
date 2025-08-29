"use client";

import { useState } from "react";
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

interface TierCreateModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (newTier: InvestmentTier) => void;
  existingTiers: InvestmentTier[];
}

export function TierCreateModal({ open, onClose, onSave, existingTiers }: TierCreateModalProps) {
  const [formData, setFormData] = useState({
    tier: Math.max(...existingTiers.map(t => t.tier)) + 1,
    minInvestment: 10000,
    maxInvestment: 50000,
    roi: 15,
    durationDays: 90,
    range: "$10K - $50K",
    duration: "90 Days",
    isActive: true
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (formData.minInvestment >= formData.maxInvestment) {
      newErrors.minInvestment = "Min investment must be less than max investment";
    }

    if (formData.roi <= 0 || formData.roi > 100) {
      newErrors.roi = "ROI must be between 1% and 100%";
    }

    if (formData.durationDays <= 0) {
      newErrors.duration = "Duration must be greater than 0 days";
    }

    if (!formData.range.trim()) {
      newErrors.range = "Investment range is required";
    }

    if (!formData.duration.trim()) {
      newErrors.durationText = "Duration text is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    const newTier: InvestmentTier = {
      tier: formData.tier,
      range: formData.range,
      duration: formData.duration,
      durationDays: formData.durationDays,
      roi: `${formData.roi}%`,
      minInvestment: formData.minInvestment,
      maxInvestment: formData.maxInvestment,
      isActive: formData.isActive
    };

    onSave(newTier);
    onClose();
    
    // Reset form
    setFormData({
      tier: Math.max(...existingTiers.map(t => t.tier)) + 1,
      minInvestment: 10000,
      maxInvestment: 50000,
      roi: 15,
      durationDays: 90,
      range: "$10K - $50K",
      duration: "90 Days",
      isActive: true
    });
    setErrors({});
  };

  const updateFormData = (field: string, value: string | number | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Auto-generate range when investment amounts change
    if (field === 'minInvestment' || field === 'maxInvestment') {
      const min = field === 'minInvestment' ? value : formData.minInvestment;
      const max = field === 'maxInvestment' ? value : formData.maxInvestment;
      
      const formatAmount = (amount: number) => {
        if (amount >= 1000000) return `$${(amount / 1000000).toFixed(0)}M`;
        if (amount >= 1000) return `$${(amount / 1000).toFixed(0)}K`;
        return `$${amount}`;
      };
      
      setFormData(prev => ({
        ...prev,
        [field]: value,
        range: `${formatAmount(min)} - ${formatAmount(max)}`
      }));
    }
    
    // Auto-generate duration text when days change
    if (field === 'durationDays') {
      setFormData(prev => ({
        ...prev,
        [field]: value,
        duration: `${value} Days`
      }));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create New Investment Tier</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="tierNumber">Tier Number</Label>
            <Input
              id="tierNumber"
              type="number"
              value={formData.tier}
              onChange={(e) => updateFormData('tier', parseInt(e.target.value))}
              disabled
              className="bg-muted"
            />
            <p className="text-xs text-muted-foreground mt-1">Auto-assigned next available tier number</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="minInvestment">Min Investment ($)</Label>
              <Input
                id="minInvestment"
                type="number"
                value={formData.minInvestment}
                onChange={(e) => updateFormData('minInvestment', parseInt(e.target.value))}
                className={errors.minInvestment ? "border-red-500" : ""}
              />
              {errors.minInvestment && (
                <p className="text-xs text-red-500 mt-1">{errors.minInvestment}</p>
              )}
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
                min="1"
                max="100"
                value={formData.roi}
                onChange={(e) => updateFormData('roi', parseInt(e.target.value))}
                className={errors.roi ? "border-red-500" : ""}
              />
              {errors.roi && (
                <p className="text-xs text-red-500 mt-1">{errors.roi}</p>
              )}
            </div>
            <div>
              <Label htmlFor="duration">Duration (Days)</Label>
              <Input
                id="duration"
                type="number"
                min="1"
                value={formData.durationDays}
                onChange={(e) => updateFormData('durationDays', parseInt(e.target.value))}
                className={errors.duration ? "border-red-500" : ""}
              />
              {errors.duration && (
                <p className="text-xs text-red-500 mt-1">{errors.duration}</p>
              )}
            </div>
          </div>
          
          <div>
            <Label htmlFor="range">Investment Range (Auto-generated)</Label>
            <Input
              id="range"
              value={formData.range}
              onChange={(e) => updateFormData('range', e.target.value)}
              className="bg-muted"
            />
            <p className="text-xs text-muted-foreground mt-1">Updates automatically based on min/max amounts</p>
          </div>
          
          <div>
            <Label htmlFor="durationText">Duration Text (Auto-generated)</Label>
            <Input
              id="durationText"
              value={formData.duration}
              onChange={(e) => updateFormData('duration', e.target.value)}
              className="bg-muted"
            />
            <p className="text-xs text-muted-foreground mt-1">Updates automatically based on duration days</p>
          </div>
          
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) => updateFormData('isActive', e.target.checked)}
              className="rounded border-gray-300"
            />
            <Label htmlFor="isActive">Create tier as active</Label>
          </div>
          
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Create Tier
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}