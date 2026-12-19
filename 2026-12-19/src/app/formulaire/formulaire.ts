import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulaire',
  imports: [FormsModule],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.css',
})
export class Formulaire {
  email = signal('')
  nom = signal('')
  onEmailInput(event: Event) {
    this.email.set((event.target as HTMLInputElement).value);
  }
}
