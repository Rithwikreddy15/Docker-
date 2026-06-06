
  // constructor(private httpclient: HttpClient) {}

  // apiKey: string = " AHFG53ZN92M90MHQ"; // Use your actual key
  // stockResults: any;

  // // Use the simple style you like
  // getStocks(symbol: string) {
  //   let myUrl = "https://alphavantage.co" + symbol + "&apikey=" + this.apiKey;
    
  //   this.httpclient.get(myUrl).subscribe((data) => {
  //      this.stockResults = data;
  //   });
  // }

// import { Component, signal } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { CommonModule } from '@angular/common';
 
// @Component({
//   selector: 'app-root',
//   imports: [CommonModule],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
  
  
//   constructor(private httpClient:HttpClient){}
//   url:string='http://localhost:5000/products'
//   // results: any[] = []; 
//   results:any

 
//   getAllProducts(){
//     this.httpClient.get(this.url).subscribe((pulledData:any)=>{this.results=pulledData});
    
//   }
 
// //   //Read:get product with specific id
  
//   getProductById(id:number){
//     this.httpClient.get(this.url+"/"+id).subscribe((pulledData:any)=>{this.results=pulledData});
//   }}
 
//   // Create: Add a new product
//   addProduct(newProduct: any) {
//     return this.httpClient.post(this.url, newProduct)
//       .subscribe((response) => {
//         console.log('Created:', response);
//         this.results.push(response); // Update local list
//       });
//   }
 
//   // Delete: Remove a product
//   deleteProduct(id: number) {
//     return this.httpClient.delete(`${this.url}/${id}`)
//       .subscribe(() => {
//       console.log('Deleted ID:', id);
//       // Remove from local array to update UI
//       this.results = this.results.filter((item: any) => item.id !== id);
//     });
//   }
 
//   // Update: Replace an entire product (PUT)
// updateProduct(id: number, updatedData: any) {
//   return this.httpClient.put(`${this.url}/${id}`, updatedData)
//     .subscribe((response) => {
//       console.log('Updated:', response);
//     });
// }
 
// // Patch: Update specific fields only
// patchProduct(id: number, partialData: any) {
//   return this.httpClient.patch(`${this.url}/${id}`, partialData)
//     .subscribe((response) => {
//       console.log('Patched:', response);
//     });
// }
 
 
// }


import { Component, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { IProduct } from './iproduct';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //protected readonly title = signal('api');

  constructor(private httpClient:HttpClient){}
  
  url='http://localhost:5000/products'
  products: IProduct[]=[];
  product: IProduct = {id: 0, description: '', manufacturingYear: '', in_stock: ''};

  //Read:get all products
  getAllProducts(){
    //var url='http://localhost:5000/products'
    //this.results = this.httpClient.get<any[]>(url);
    this.httpClient.get(this.url).subscribe((pulledData:any)=>{this.products=pulledData});
  }

  //Read:get product with specific id
  getProductById(id:number){
    //var url='http://localhost:5000/products'
    this.httpClient.get(this.url+"/"+id).subscribe((pulledData:any)=>{this.product=pulledData});
  }

  // Create: Add a new product
  addProduct(newProduct: IProduct) {
    return this.httpClient.post(this.url, newProduct)
      .subscribe((response) => {
        console.log('Created:', response);
        this.products.push(newProduct); // Update local list
      });
  }

  // Delete: Remove a product
  deleteProduct(id: number) {
    return this.httpClient.delete(`${this.url}/${id}`)
      .subscribe(() => {
      console.log('Deleted ID:', id);
      // Remove from local array to update UI
      this.products = this.products.filter((item: IProduct) => item.id !== id);
    });
  }

  // Update: Replace an entire product (PUT)
updateProduct(updatedProduct:IProduct) {
  return this.httpClient.put(`${this.url}`, updatedProduct)
    .subscribe((response) => {
      console.log('Updated:', response);
    });
}

// Patch: Update specific fields only
patchProduct(productId: number, productDescription:string) {
  var body={description:productDescription}
  return this.httpClient.patch(`${this.url}/${productId}`, body)
    .subscribe((response) => {
      console.log('Patched:', response);
    });
}
}
