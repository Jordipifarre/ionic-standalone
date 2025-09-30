import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonImg,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent, IonRow, IonGrid, IonCol, IonChip, IonLabel, IonList, IonItem, IonAccordionGroup, IonAccordion, IonButtons,
  IonMenuButton, } from '@ionic/angular/standalone';



import { ProductsApiService } from 'src/app/services/store.service';
import { Product } from 'src/app/shared/models/product.model';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.page.html',
  styleUrls: ['./product-details.page.scss'],
  standalone: true,
  imports: [IonButtons, IonItem, IonList, IonLabel, IonChip, 
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonImg,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonAccordion, 
    IonAccordionGroup,
    RouterLink,
    IonButtons,
    IonMenuButton
  ]
})
export class ProductDetailsPage implements OnInit {
  product: Product | undefined;

  private route = inject(ActivatedRoute);
  private productService = inject(ProductsApiService);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.productService.getProduct(id).subscribe({
        next: (res) => this.product = res,
        error: (err) => console.error('Error loading product', err),
      });
    }
  }
}
