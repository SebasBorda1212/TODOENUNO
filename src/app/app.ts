import { Component } from '@angular/core';

import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Caracteristicas } from './components/caracteristicas/caracteristicas';
import { Nosotros } from './components/nosotros/nosotros';
import { Testimonios } from './components/testimonios/testimonios';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Navbar,
    Hero,
    Caracteristicas,
    Nosotros,
    Testimonios,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
