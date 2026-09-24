export interface itemsSelectInterface {
  label: string;
  value: string | null;
}

export const handleButtonHref = (e: string) => {
    window.location.href = `${e}`
};
