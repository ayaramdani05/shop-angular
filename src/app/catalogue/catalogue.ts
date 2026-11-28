import { Component, inject } from '@angular/core';
import { PanierService } from '../panier.service';
import { Produit } from '../produit.model';
import { ProduitComponent } from '../produit/produit';

@Component({
  selector: 'app-catalogue',
  imports: [ProduitComponent],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss'
})
export class CatalogueComponent {
  panier = inject(PanierService);

  produits: Produit[] = [
    { id: 1, nom: 'Clavier', prix: 25 },
    { id: 2, nom: 'Souris', prix: 15 },
    { id: 3, nom: 'Écran', prix: 120 }
  ];

  onAjouter(produit: Produit) {
    this.panier.ajouter(produit);
  }
}