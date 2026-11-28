import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Catalogues } from './catalogues/catalogues';
import { PanierService } from './cart';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Catalogues],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  panier = inject(PanierService);
  protected readonly title = signal('angular-2026-11-28');
}
