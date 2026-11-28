import { Injectable, signal, computed } from '@angular/core';
import { Produit } from './produit.model';

@Injectable({ providedIn: 'root' })
export class PanierService {
  produits = signal<Produit[]>([]);
  total = computed(() =>
    this.produits().reduce((somme, p) => somme + p.prix, 0)
  );

  ajouter(produit: Produit) {
    this.produits.update(items => [...items, produit]);
  }

  vider() {
    this.produits.set([]);
  }
}