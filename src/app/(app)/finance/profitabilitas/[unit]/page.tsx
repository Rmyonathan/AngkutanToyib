import { notFound } from "next/navigation";
import { UnitProfitDetailView } from "@/components/finance/unit-profit-detail-view";
import {
  getUnitProfitDetail,
  resolveFinanceRange,
  type FinancePeriodSearchParams,
} from "@/lib/finance/get-financial-hpp";

export const dynamic = "force-dynamic";

export default async function UnitProfitDetailPage({
  params,
  searchParams,
}: {
  params: { unit: string };
  searchParams: FinancePeriodSearchParams;
}) {
  const unitNumber = decodeURIComponent(params.unit);
  const range = resolveFinanceRange(searchParams);
  const data = await getUnitProfitDetail(unitNumber, range);
  if (!data) notFound();
  return <UnitProfitDetailView data={data} />;
}
