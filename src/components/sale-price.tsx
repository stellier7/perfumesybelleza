import { PriceMarkup } from "@/components/price-markup";
import { offerPrice } from "@/lib/sale";

export function SalePrice({
  list,
  className,
  compareClassName,
}: {
  list: number;
  className?: string;
  compareClassName?: string;
}) {
  return <PriceMarkup list={list} pay={offerPrice(list)} className={className} compareClassName={compareClassName} />;
}
