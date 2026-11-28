import { Injectable, computed, signal } from '@angular/core';

export type Produit = Record<string, unknown>;

@Injectable({ providedIn: 'root' })
export class PanierService {
  articles = signal<Produit[]>([]);
  total = computed(() =>
    this.articles().reduce((somme, p) => somme + Number(p['prix']), 0)
  );

  ajouter(produit: Produit) {
    this.articles.update(liste => [...liste, produit]);
  }
}