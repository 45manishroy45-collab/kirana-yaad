export interface User {
  email: string;
  displayName?: string;
  nickname?: string;
  profilePhoto?: string; // To store base64 image data
}

export interface Item {
  id: string;
  name: string;
  qty: number;
  unit?: string;
  estPrice?: number;
  bought: boolean;
}

export interface Shop {
  id: number;
  name: string;
  category: string;
  distance?: number;
  isOpen: boolean;
  items: string[]; // for demo purposes
}

export interface Order {
  id: string;
  shop: Shop;
  items: Item[];
  total: number;
  date: string;
  paid: boolean;
}
