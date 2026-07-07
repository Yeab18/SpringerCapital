import Panel from "@/components/ui/Panel";
import Eyebrow from "@/components/ui/Eyebrow";
import YearTabs from "@/components/controls/YearTabs";
import GraphKindToggle from "@/components/controls/GraphKindToggle";
import FloorFilter from "@/components/controls/FloorFilter";
import { FiscalYear, GraphKind } from "@/types/revenue";

interface ControlsBarProps {
  years: FiscalYear[];
  activeYear: FiscalYear;
  onYearChange: (year: FiscalYear) => void;
  graphKind: GraphKind;
  onGraphKindChange: (kind: GraphKind) => void;
  floor: number;
  onFloorChange: (value: number) => void;
}

export default function ControlsBar({
  years,
  activeYear,
  onYearChange,
  graphKind,
  onGraphKindChange,
  floor,
  onFloorChange,
}: ControlsBarProps) {
  return (
    <Panel className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1">
        <Eyebrow>Fiscal year</Eyebrow>
        <YearTabs years={years} active={activeYear} onChange={onYearChange} />
      </div>

      <div className="flex flex-col gap-1">
        <Eyebrow>Visualization</Eyebrow>
        <GraphKindToggle active={graphKind} onChange={onGraphKindChange} />
      </div>

      <FloorFilter value={floor} onChange={onFloorChange} />
    </Panel>
  );
}
