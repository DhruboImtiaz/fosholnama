"use client";

import { hardwareComparison } from "@/data/mock-hardware";
import { cn } from "@/lib/utils";

export function HardwareComparisonTable({ bn }: { bn: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-accent-light/50 text-left text-text-secondary border-b border-border">
            <th className="px-4 py-3 font-medium">{bn ? "দিক" : "Aspect"}</th>
            <th className="px-4 py-3 font-medium">{bn ? "মোবাইল অ্যাপ" : "Mobile app"}</th>
            <th className="px-4 py-3 font-medium">{bn ? "অ্যাসেসমেন্ট স্টেশন" : "Assessment station"}</th>
          </tr>
        </thead>
        <tbody>
          {hardwareComparison.map((row, i) => (
            <tr
              key={row.aspectEn}
              className={cn(
                "border-b border-border last:border-0",
                i % 2 === 0 && "bg-surface",
              )}
            >
              <td className="px-4 py-3 font-medium text-text">
                {bn ? row.aspectBn : row.aspectEn}
              </td>
              <td className="px-4 py-3 text-text-secondary">
                {bn && "mobileBn" in row ? row.mobileBn : row.mobile}
              </td>
              <td className="px-4 py-3 text-forest font-medium">
                {bn && "stationBn" in row ? row.stationBn : row.station}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}