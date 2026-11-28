import { Component } from '@angular/core';
import { Catalogues } from '../catalogues/catalogues';

@Component({
  selector: 'app-header',
  imports: [Catalogues],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {}
