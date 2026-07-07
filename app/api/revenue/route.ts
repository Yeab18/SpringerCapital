import { NextRequest, NextResponse } from "next/server";
import { revenueSeed } from "@/data/revenueSeed";
import { FiscalYear } from "@/types/revenue";

const VALID_YEARS: FiscalYear[] = [2022, 2023, 2024];

// GET /api/revenue            -> whole dataset (all years)
// GET /api/revenue?year=2024  -> single year
export async function GET(request: NextRequest) {
  const yearParam = request.nextUrl.searchParams.get("year");

  if (!yearParam) {
    return NextResponse.json(revenueSeed);
  }

  const year = Number(yearParam) as FiscalYear;

  if (!VALID_YEARS.includes(year)) {
    return NextResponse.json(
      { error: `year must be one of ${VALID_YEARS.join(", ")}` },
      { status: 400 }
    );
  }

  return NextResponse.json({ [year]: revenueSeed[year] });
}
