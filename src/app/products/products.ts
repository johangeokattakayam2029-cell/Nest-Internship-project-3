import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from '../card/card';
import { Api } from '../api';

@Component({
  imports: [Card],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  cards: any[]=[];
  constructor(private api_service:Api,private cdr:ChangeDetectorRef){}


  ngOnInit(){

    this.api_service.getProducts().subscribe((res:any)=>{
      this.cards=res;
      this.cdr.detectChanges()
    })
  }
}
