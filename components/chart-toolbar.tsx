"use client";

import { Button } from "@/components/ui/button";
import { downloadCsv } from "@/lib/charts/csv";

export function ChartToolbar({
  showTable,
  tableId,
  onToggle,
  filename,
  header,
  rows,
}: {
  showTable: boolean;
  tableId: string;
  onToggle: () => void;
  filename: string;
  header: string[];
  rows: (string | number)[][];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        type="button"
        variant="outline"
        className="h-11 rounded-none px-3"
        aria-expanded={showTable}
        aria-controls={tableId}
        onClick={onToggle}
      >
        {showTable ? "Hide table" : "Show table"}
      </Button>
      <Button
        type="button"
        variant="outline"
        className="h-11 rounded-none px-3"
        onClick={() => downloadCsv(filename, header, rows)}
      >
        Download CSV
      </Button>
    </div>
  );
}
