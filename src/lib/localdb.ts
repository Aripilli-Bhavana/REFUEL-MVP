// src/lib/localdb.ts

export interface Profile {
  id: string;
  name: string;
  email: string;
}

export interface Order {
  id: string;
  liters: number;
  price: number;
  serviceType?: string;
  address?: string;
  phoneNumber?: string;
  createdAt: string;
}

// Save a profile
export function saveProfile(profile: Profile) {
  const profiles = getProfiles();
  profiles.push(profile);
  localStorage.setItem("profiles", JSON.stringify(profiles));
}

// Get all profiles
export function getProfiles(): Profile[] {
  const data = localStorage.getItem("profiles");
  return data ? JSON.parse(data) : [];
}

// Save an order
export function saveOrder(order: Order) {
  const orders = getOrders();
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));
}

// Get all orders
export function getOrders(): Order[] {
  const data = localStorage.getItem("orders");
  return data ? JSON.parse(data) : [];
}
