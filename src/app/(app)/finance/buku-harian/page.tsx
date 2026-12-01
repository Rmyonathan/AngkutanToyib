import { BukuHarianView } from "@/components/finance/buku-harian-view";
import {
  getFinancialHppData,
  resolveFinanceRange,
  type FinancePeriodSearchParams,
} from "@/lib/finance/get-financial-hpp";

export const dynamic = "force-dynamic";

export default async function BukuHarianPage({
  searchParams,
}: {
  searchParams: FinancePeriodSearchParams;
}) {
  const range = resolveFinanceRange(searchParams);
  const data = await getFinancialHppData(range);
  return <BukuHarianView data={data} />;
}
