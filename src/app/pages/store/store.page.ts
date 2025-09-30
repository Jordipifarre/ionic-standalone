import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonSearchbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent, IonImg } from '@ionic/angular/standalone';

import { ProductsApiService } from 'src/app/services/store.service';
import { Product } from 'src/app/shared/models/product.model';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-store',
  templateUrl: './store.page.html',
  styleUrls: ['./store.page.scss'],
  standalone: true,
  imports: [IonImg, 
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonGrid,
    IonRow,
    IonCol,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonSearchbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    RouterLink
  ]
})
export class StorePage implements OnInit {

  products: Product[] = [];            // Tots els productes carregats
  filteredProducts: Product[] = [];    // Productes filtrats a mostrar
  categories: string[] = [];           // Categories disponibles

  selectedCategory: string = '';       // Categoria seleccionada
  searchTerm: string = '';             // Text de cerca

  categoryControl = new FormControl('');
  searchControl = new FormControl('');


  productsApiService = inject(ProductsApiService)

  ngOnInit() {
    
    this.loadProducts();
    this.loadCategories();
    
    this.categoryControl.valueChanges.subscribe(() => {
      this.applyFilters();
    });

    this.searchControl.valueChanges.subscribe(() => {
      this.applyFilters();
    });
  }

  /**
   * Carrega tots els productes des del servei.
   */
  loadProducts() {
    this.productsApiService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = products; // Inicialment, mostrem tots
      },
      error: (err) => console.error(err)
    });
  }

  /**
   * Carrega categories des del servei.
   */
  loadCategories() {
    this.productsApiService.getCategories().subscribe({
      next: (cats) => {
        this.categories = cats;
      },
      error: (err) => console.error(err)
    });
  }

  /**
   * Filtra productes segons cerca i categoria.
   */
  applyFilters() {
    let filtered = [...this.products];

    const selectedCategory = this.categoryControl.value;
    const searchTerm = this.searchControl.value?.toLowerCase() || '';

    if (selectedCategory) {
      filtered = filtered.filter(
        (p) => p.category === selectedCategory
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchTerm) ||
          p.brand?.toLowerCase().includes(searchTerm)
      );
    }

    this.filteredProducts = filtered;
  }


  /**
   * Quan canvia la categoria.
   */
  onCategoryChange() {
    this.applyFilters();
  }

  /**
   * Quan escrius al buscador.
   */
  onSearchChange() {
    this.applyFilters();
  }
}
