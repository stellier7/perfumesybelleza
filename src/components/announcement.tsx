import { SHIPPING_LPS, store } from "@/config";
import { formatPrice } from "@/lib/pricing";

export function Announcement() {
  return (
    <p className="bg-ink px-4 py-2 text-center text-[0.72rem] leading-5 tracking-wide text-champagne">
      <span className="block sm:inline">Envío de {formatPrice(SHIPPING_LPS)} con {store.carrier}.</span>{" "}
      <span className="block sm:inline">Pedidos listos a las {store.orderFillTime}</span>{" "}
      <span className="block sm:inline">Entrega en {store.shippingDays}.</span>
    </p>
  );
}
