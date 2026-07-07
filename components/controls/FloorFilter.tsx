import Eyebrow from "@/components/ui/Eyebrow";
import NumberField from "@/components/ui/NumberField";

interface FloorFilterProps {
  value: number;
  onChange: (value: number) => void;
}

export default function FloorFilter({ value, onChange }: FloorFilterProps) {
  return (
    <div className="flex flex-col gap-1">
      <Eyebrow>Hide months below</Eyebrow>
      <NumberField
        min={0}
        step={500}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        placeholder="e.g. 12000"
        className="w-36"
      />
    </div>
  );
}
