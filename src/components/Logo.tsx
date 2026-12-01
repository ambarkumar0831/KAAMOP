import { Users } from "lucide-react";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative grid size-10 place-items-center rounded-xl bg-navy text-primary-foreground shadow-md">
        <Users className="size-5" />
        <span className="absolute -right-1 -top-1 size-3 rounded-full bg-saffron ring-2 ring-background" />
      </div>
      <div className="leading-tight">
        <div className={`text-xl font-extrabold tracking-tight ${light ? "text-primary-foreground" : "text-navy"}`}>KAAMOP</div>
        <div className={`text-[11px] font-medium ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>Where Every Skill Finds an Opportunity</div>
      </div>
    </div>
  );
}
