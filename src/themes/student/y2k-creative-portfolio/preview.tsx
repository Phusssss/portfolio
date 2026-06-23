"use client";

import { PortfolioProps } from "@/types";
import { Portfolio } from "./portfolio";

export function Preview({ data }: PortfolioProps) {
  return (
    <div style={{ transform: "scale(0.25)", transformOrigin: "top left", width: "400%", height: "400%" }}>
      <Portfolio data={data} />
    </div>
  );
}
