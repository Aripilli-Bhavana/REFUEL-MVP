
// src/lib/localdb.ts
liters: number;
price: number;
serviceType?: string;
address?: string;
phoneNumber?: string;
createdAt: string;
};


const USERS_KEY = "refuel_users_v1";
const ORDERS_KEY = "refuel_orders_v1";
const CURRENT_USER_KEY = "refuel_current_user_v1";


export function getUsers(): User[] {
try {
return JSON.parse(localStorage.getItem(USERS_KEY) || "[]") as User[];
} catch {
return [];
}
}


export function saveUser(user: User) {
const all = getUsers();
all.unshift(user);
localStorage.setItem(USERS_KEY, JSON.stringify(all));
localStorage.setItem(CURRENT_USER_KEY, user.id);
}


export function getCurrentUserId(): string | null {
return localStorage.getItem(CURRENT_USER_KEY);
}


export function clearCurrentUser() {
localStorage.removeItem(CURRENT_USER_KEY);
}


export function getOrders(): Order[] {
try {
return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]") as Order[];
} catch {
return [];
}
}


export function saveOrder(order: Order) {
const all = getOrders();
all.unshift(order);
localStorage.setItem(ORDERS_KEY, JSON.stringify(all));
}


export function clearOrders() {
localStorage.removeItem(ORDERS_KEY);
}


export function exportOrdersCSV(): string {
const orders = getOrders();
const rows = [["id","createdAt","userId","name","fuelType","liters","price","address","phoneNumber"]];
orders.forEach(o => rows.push([o.id, o.createdAt, o.userId || "", o.name || "", o.fuelType, String(o.liters), String(o.price), o.address || "", o.phoneNumber || ""]));
return rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");
}