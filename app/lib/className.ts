import { itemsSelectInterface } from "./external";

export const classSelectItem: itemsSelectInterface[] = [
    {
        label:'Class',
        value:null
    },
  {
    label: "X DPIB 1",
    value: "x-dpib-1",
  },
  {
    label: "X DPIB 2",
    value: "x-dpib-2",
  },
  {
    label: "X TKP 1",
    value: "x-tkp-1",
  },
  {
    label: "X TKP 2",
    value: "x-tkp-2",
  },
  {
    label: "X TITL 1",
    value: "x-titl-1",
  },
  {
    label: "X TITL 2",
    value: "x-titl-2",
  },
  {
    label: "X TITL 3",
    value: "x-titl-3",
  },
  {
    label: "X TP 1",
    value: "x-tp-1",
  },
  {
    label: "X TP 2",
    value: "x-tp-2",
  },
  {
    label: "X DGM",
    value: "x-dgm",
  },
  {
    label: "X TKR 1",
    value: "x-tkr-1",
  },
  {
    label: "X TKR 2",
    value: "x-tkr-2",
  },
  {
    label: "X TKJ",
    value: "x-tkj",
  },
  {
    label: "X RPL",
    value: "x-rpl",
  },
  {
    label: "X SIJA",
    value: "x-sija",
  },
  {
    label: "X DKV",
    value: "x-dkv",
  },
  {
    label: "XI DPIB 1",
    value: "xi-dpib-1",
  },
  {
    label: "XI DPIB 2",
    value: "xi-dpib-2",
  },
  {
    label: "XI TKP 1",
    value: "xi-tkp-1",
  },
  {
    label: "XI TKP 2",
    value: "xi-tkp-2",
  },
  {
    label: "XI TITL 1",
    value: "xi-titl-1",
  },
  {
    label: "XI TITL 2",
    value: "xi-titl-2",
  },
  {
    label: "XI TITL 3",
    value: "xi-titl-3",
  },
  {
    label: "XI TP 1",
    value: "xi-tp-1",
  },
  {
    label: "XI TP 2",
    value: "xi-tp-2",
  },
  {
    label: "XI DGM",
    value: "xi-dgm",
  },
  {
    label: "XI TKR",
    value: "xi-tkr",
  },
  {
    label: "XI TKJ 1",
    value: "xi-tkj-1",
  },
  {
    label: "XI TKJ 2",
    value: "xi-tkj-2",
  },
  {
    label: "XI RPL",
    value: "xi-rpl",
  },
  {
    label: "XI SIJA",
    value: "xi-sija",
  },
  {
    label: "XI DKV",
    value: "xi-dkv",
  },
  {
    label: "XII DPIB 1",
    value: "xii-dpib-1",
  },
  {
    label: "XII DPIB 2",
    value: "xii-dpib-2",
  },
  {
    label: "XII TKP 1",
    value: "xii-tkp-1",
  },
  {
    label: "XII TKP 2",
    value: "xii-tkp-2",
  },
  {
    label: "XII TITL 1",
    value: "xii-titl-1",
  },
  {
    label: "XII TITL 2",
    value: "xii-titl-2",
  },
  {
    label: "XII TITL 3",
    value: "xii-titl-3",
  },
  {
    label: "XII TP 1",
    value: "xii-tp-1",
  },
  {
    label: "XII TP 2",
    value: "xii-tp-2",
  },
  {
    label: "XII DGM",
    value: "xii-dgm",
  },
  {
    label: "XII TKR 1",
    value: "xii-tkr-1",
  },
  {
    label: "XII TKR 2",
    value: "xii-tkr-2",
  },
  {
    label: "XII TKJ",
    value: "xii-tkj",
  },
  {
    label: "XII RPL",
    value: "xii-rpl",
  },
  {
    label: "XII SIJA",
    value: "xii-sija",
  },
  {
    label: "XII DKV",
    value: "xii-dkv",
  },
  {
    label: "XIII SIJA",
    value: "xiii-sija",
  },
];

export const valueToString = (className: string) => {
    if(!className){
        return
    }
    const response = (className.replaceAll("-"," ")).toUpperCase()

    return response
};
