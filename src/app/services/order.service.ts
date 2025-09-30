import { Injectable, signal } from "@angular/core";
import { OrderItem } from "../shared/models/order-item.model";
import { MenuItem } from "../shared/models/menu-item.model";
import { Preferences } from "@capacitor/preferences";

@Injectable({
    providedIn: 'root'
})
export class OrderService {

    orderItems = signal<OrderItem[]>([]);
    
    get order(){
        return this.orderItems();
    }

    addItem(item: MenuItem, quantity: number = 1) {
        if (!this.isQuantityValid(quantity)) {
            console.warn('[OrderService] Quantitat no vàlida:', quantity);
            return;
        }

        const currentItems = this.orderItems();
        const index = this.findItemIndex(item.id, currentItems);    

        if (index !== -1) {
            this.increaseQuantity(index, quantity, currentItems);
            console.log(`[OrderService] Quantitat actualitzada per ${item.name}. Nova quantitat: ${currentItems[index].quantity}`);
        } else {
            this.addNewItem(item, quantity, currentItems);
            console.log('[OrderService] Nou item afegit:', { item, quantity });
        }
    }

    /**
     * Valida que la quantitat sigui > 0
     */
    private isQuantityValid(quantity: number): boolean {
        return quantity > 0;
    }

    /**
     * Troba la posició d’un item a l’array d’orderItems
     * @returns l’índex o -1 si no existeix
     */
    private findItemIndex(itemId: string, items: OrderItem[]): number {
        return items.findIndex(i => i.item.id === itemId);
    }

    /**
     * Incrementa la quantitat d’un item existent
     */
    private increaseQuantity(index: number, quantity: number, items: OrderItem[]): void {
        const updatedItems = [...items];
        updatedItems[index] = {
            ...updatedItems[index],
            quantity: updatedItems[index].quantity + quantity
        };
        this.orderItems.set(updatedItems);
    }

    /**
     * Afegeix un nou item a l’ordre
     */
    private addNewItem(item: MenuItem, quantity: number, items: OrderItem[]): void {
        const newItem: OrderItem = {
            item,
            quantity
        };
        this.orderItems.set([...items, newItem]);
    }
    
    removeItem(itemId: string): void {
        
        const newOrderItems = this.orderItems().filter( order => order.item.id !== itemId);
        this.orderItems.set(newOrderItems);

    }

    clear(): void {
        this.orderItems.set([]);
        console.log('[OrderService] Comanda buidada.');
    }


    getTotal(): number {
        
        const currentItems = this.orderItems();

        const total = currentItems.reduce((acc, orderItem) => {
            return acc + orderItem.item.price * orderItem.quantity;
        }, 0);

        const roundedTotal = Math.round(total * 100) / 100;
        console.log('[OrderService] Total calculat:', roundedTotal);

        return roundedTotal;
    }

    updateItemQuantity(itemId: string, newQuantity: number): void {
        if (!this.isQuantityValid(newQuantity)) {
            console.warn('[OrderService] Quantitat no vàlida:', newQuantity);
            return;
        }

        const currentItems = this.orderItems();
        const index = this.findItemIndex(itemId, currentItems);

        if (index !== -1) {
            const updatedItems = [...currentItems];
            updatedItems[index] = {
                ...updatedItems[index],
                quantity: newQuantity
            };
            this.orderItems.set(updatedItems);
            console.log(`[OrderService] Quantitat actualitzada per ${updatedItems[index].item.name}. Nova quantitat: ${newQuantity}`);
        } else {
            console.warn('[OrderService] Intent de modificar item inexistent:', itemId);
        }
    }

    hasItem(itemId: string): boolean {
        return this.findItemIndex(itemId, this.orderItems()) !== -1;
    }

    getItemQuantity(itemId: string): number {
        const item = this.orderItems().find(i => i.item.id === itemId);
        return item ? item.quantity : 0;
    }

    async saveOrderToStorage(): Promise<void> {
        await Preferences.set({
            key: "current-order",
            value: JSON.stringify(this.orderItems())
        });
        console.log('[OrderService] Comanda guardada a storage.');
    }
    
    async loadOrderFromStorage(): Promise<void> {
        const { value } = await Preferences.get({ key: 'current-order' });
        if (value) {
            this.orderItems.set(JSON.parse(value));
            console.log('[OrderService] Comanda carregada de storage.');
        }
    }


}


