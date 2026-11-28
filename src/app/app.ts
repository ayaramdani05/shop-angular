import { Component, inject } from '@angular/core';
import { CatalogueComponent } from './catalogue/catalogue';
import { PanierService } from './panier.service';

@Component({
  selector: 'app-root',
  imports: [CatalogueComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  panier = inject(PanierService);
}