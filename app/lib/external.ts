export interface itemsSelectInterface {
  label: string;
  value: string | null;
}

export const handleStorePath = (path: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem("lastPath", path);
  }
}

export const getLastPage = () => {
  if (typeof window !== 'undefined') {
    const lastPath = localStorage.getItem("lastPath");
    if (lastPath) return lastPath;
  }
  return '/';
}

export const goToLastPage = () => {
  if (typeof window !== 'undefined') {
    const lastPath = localStorage.getItem("lastPath");
    if (lastPath) {
      window.location.href = lastPath;
      return;
    }
  }
  window.location.href = '/';
}

export const handleButtonHref = (e: string, path:string) => {
  handleStorePath(path)
  window.location.href = `${e}`;
};
export const handleLinkHref = (
  e: React.MouseEvent<HTMLAnchorElement>,
  a: string,
  path:string
) => {
  e.preventDefault();
  handleStorePath(path)
  window.location.href = `${a}`;
};
