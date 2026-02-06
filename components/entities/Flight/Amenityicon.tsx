"use client";

import { Tooltip } from "@heroui/tooltip";
import { Check, X, LucideIcon } from "lucide-react";

interface AmenityIconProps {
  included: boolean;
  icon: LucideIcon;
  label: string;
}

export default function AmenityIcon({ included, icon: Icon, label }: AmenityIconProps) {
  return (
    <Tooltip content={label} placement="top" size="sm">
      <div className="relative w-5 h-5 cursor-pointer">
        <Icon
          size={18}
          className={included ? "text-success" : "text-default-300"}
        />
        {included ? (
          <Check
            size={10}
            strokeWidth={3}
            className="absolute -bottom-0.5 -right-0.5 text-success bg-background rounded-full"
          />
        ) : (
          <X
            size={10}
            strokeWidth={3}
            className="absolute -bottom-0.5 -right-0.5 text-danger bg-background rounded-full"
          />
        )}
      </div>
    </Tooltip>
  );
}
