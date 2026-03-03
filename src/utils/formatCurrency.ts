export default function formatCurrency(priceInCents: number) {
  const price = priceInCents / 100;
  const rounded = Number(price.toFixed(2));

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(rounded);
}
