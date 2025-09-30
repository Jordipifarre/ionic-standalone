import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonList, IonItem, IonLabel, IonRow, IonCol, IonIcon, IonListHeader } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

import { OrderService } from 'src/app/services/order.service';
import { MENU_ITEMS } from 'src/app/data/menu';
import { MenuItem } from 'src/app/shared/models/menu-item.model';
import { OrderItem } from 'src/app/shared/models/order-item.model';

import { addIcons } from 'ionicons';
import { addOutline, removeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: true,
  imports: [
    IonListHeader,
    IonIcon,
    IonRow,
    IonCol,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonList,
    IonItem,
    IonLabel,
    CommonModule,
    RouterLink
  ]
})
export class MenuPage implements OnInit {

  private orderService = inject(OrderService);
  menuItems: MenuItem[] = [];

  constructor() {
    addIcons({
      'add-outline': addOutline,
      'remove-outline': removeOutline
    });
  }

  ngOnInit() {
    this.menuItems = MENU_ITEMS;
    this.orderService.loadOrderFromStorage(); 
  }

  get orderItems(): OrderItem[] {
    return this.orderService.orderItems(); // Reactiu
  }

  getQuantity(itemId: string): number {
    return this.orderService.getItemQuantity(itemId);
  }

  incrementQuantity(item: MenuItem): void {
    this.orderService.addItem(item, 1);
  }

  decrementQuantity(item: MenuItem): void {
    const current = this.orderService.getItemQuantity(item.id);
    if (current > 1) {
      this.orderService.updateItemQuantity(item.id, current - 1);
    } else {
      this.orderService.removeItem(item.id); 
    }
  }

  getTotal(): number {
    return this.orderService.getTotal();
  }

  clearOrder(): void {
    this.orderService.clear();
  }
}
