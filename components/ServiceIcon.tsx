import { BatteryCharging, Cog, Crosshair, Disc3, Droplets, Gauge, LifeBuoy, Snowflake, Truck, Wind } from "lucide-react";
import type { Service } from "@/content/services";

const map = { tire: LifeBuoy, alignment: Crosshair, brakes: Disc3, lift: Truck, oil: Droplets, engine: Gauge, ac: Snowflake, battery: BatteryCharging, transmission: Cog, exhaust: Wind };
export function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  const I = map[name];
  return <I aria-hidden className={className} strokeWidth={1.75} />;
}
