import Chip from "@/components/ui/Chip";
import { FiscalYear } from "@/types/revenue";

interface YearTabsProps {
  years: FiscalYear[];
  active: FiscalYear;
  onChange: (year: FiscalYear) => void;
}

export default function YearTabs({ years, active, onChange }: YearTabsProps) {
  return (
    <div className="flex items-center gap-2">
      {years.map((year) => (
        <Chip key={year} selected={active === year} onClick={() => onChange(year)}>
          {year}
        </Chip>
      ))}
    </div>
  );
}
