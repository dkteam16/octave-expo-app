export interface Store {
  srNo: number;
  id: string | number;
  name: string;
  code: string | number;
  address: string;
  city: string;
  state: string | null;
  pin: number | string | null;
  model: string;
}
