import { ProfitabilitasView } from "@/components/finance/profitabilitas-view";
import {
  getFinancialHppData,
  resolveFinanceRange,
  type FinancePeriodSearchParams,
} from "@/lib/finance/get-financial-hpp";

export const dynamic = "force-dynamic";

export default async function ProfitabilitasPage({
  searchParams,
}: {
  searchParams: FinancePeriodSearchParams;
}) {
  const range = resolveFinanceRange(searchParams);
  const data = await getFinancialHppData(range);
  return <ProfitabilitasView data={data} />;
}
