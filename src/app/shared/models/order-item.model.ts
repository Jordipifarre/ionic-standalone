// src/app/models/order-item.ts
import { MenuItem } from "./menu-item.model";

export interface OrderItem {
  item: MenuItem;
  quantity: number;
}
