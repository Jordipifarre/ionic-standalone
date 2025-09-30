import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonList, IonItem, IonLabel, IonIcon, IonListHeader, IonRow, IonCol } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

import { OrderService } from 'src/app/services/order.service';
import { OrderItem } from 'src/app/shared/models/order-item.model';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-order',
  templateUrl: './order.page.html',
  styleUrls: ['./order.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButton,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
    IonListHeader,
    IonRow,
    IonCol,
    CommonModule,
    RouterLink
  ]
})
export class OrderPage implements OnInit {

  private orderService = inject(OrderService);

  constructor() {
    addIcons({ 'trash-outline': trashOutline });
  }

  ngOnInit(): void {
    // Podries carregar del storage si ho vols
    this.orderService.loadOrderFromStorage();
  }

  get orderItems(): OrderItem[] {
    return this.orderService.order;
  }

  removeItem(itemId: string): void {
    this.orderService.removeItem(itemId);
  }

  getTotal(): number {
    return this.orderService.getTotal();
  }

  clearOrder(): void {
    this.orderService.clear();
  }
}
