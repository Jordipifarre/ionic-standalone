import { Injectable } from "@angular/core";
import { Product } from "../shared/models/product.model";
import { HttpClient, HttpParams } from "@angular/common/http";
import { map, Observable, of } from "rxjs";
import { ProductListResponse } from "../shared/models/product-list.model";

@Injectable({
    providedIn: "root"
})

export class ProductsApiService{

    products : Product[] = [];
    product: Product | undefined;
    categories: string[] = [];

    private apiUrl = 'https://dummyjson.com/products'
    
    constructor(private http : HttpClient){}

    getProducts() : Observable<Product[]> {
        if(this.hasContent(this.products)){
            return of(this.products);
        }else{
            return this.loadProducts();
        }
    }

    private loadProducts() : Observable<Product[]>{
        return this.http.get<ProductListResponse>(this.apiUrl).pipe(
            map(response =>{
                this.products = response.products;
                console.log("Productes carregats", this.products);
                return this.products;
            })
        )
    }

    getProduct(id : number) : Observable<Product | undefined>{
        if(this.product === undefined){
            return this.loadProduct(id);
        }else{
            return of(this.getProductById(id));
        }
    }

    private getProductById(id : number) : Product | undefined{return this.products.find(product => product.id == id);}

    private loadProduct(id: number) : Observable<Product>{
        return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
            map(response =>{
                this.product = response;
                console.log("Producte carregat", this.product);
                return this.product;
            })
        )
    }

    getCategories() : Observable<string[]> {
        if(this.hasContent(this.categories)){
            return of(this.categories);
        }else{
            return this.loadCategories();
        }
    }

    private loadCategories() : Observable<string[]> {
        return this.http.get<string[]>(`${this.apiUrl}/${"category-list"}`).pipe(
            map(response => {
                this.categories = response;
                console.log("Categories carregades", this.categories);
                return this.categories;
            })  
        )
    }

    private hasContent(data : any) : boolean {
        return data.length > 0;
    }

    getProductsPaginated(limit: number, skip: number, select?: string[]): Observable<Product[]> {

        let params = new HttpParams()
            .set('limit', limit.toString())
            .set('skip', skip.toString());

        if (select && select.length > 0) {
            params = params.set('select', select.join(','));
        }

        return this.http.get<ProductListResponse>(this.apiUrl, { params }).pipe(
            map(response => {
                console.log("Products loaded (  paginated):", response.products);
                return response.products;
            })
        );
    }

}