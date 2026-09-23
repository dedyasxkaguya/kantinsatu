export const formatRupiah = (value: number | string): string => {
  const numberValue = typeof value === "string" ? parseFloat(value) : value;
  
  if (isNaN(numberValue)) return "0";

  return new Intl.NumberFormat("id-ID", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(numberValue);
};

export const formatCurrency = (value: number | string): string => {
  const numberValue = typeof value === "string" ? parseFloat(value) : value;
  
  if (isNaN(numberValue)) return "Rp 0";

  return new Intl.NumberFormat("id-ID", {
    style:"currency",
    currency:"IDR",
    minimumFractionDigits:0,
    maximumFractionDigits:0
  }).format(numberValue)
};