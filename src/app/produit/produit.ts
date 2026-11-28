import { Component, input, output } from '@angular/core';
import { Produit } from '../produit.model';

@Component({
  selector: 'app-produit',
  templateUrl: './produit.html',
  styleUrl: './produit.scss'
})
export class ProduitComponent {
  produit = input.required<Produit>();
  ajouter = output<Produit>();
}