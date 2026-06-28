import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { vehicule } from '../models/vehicule.model';

@Component({
  selector: 'app-accueil-component',
  imports: [
    RouterLink
  ],
  templateUrl: './accueil-component.html',
  styleUrl: './accueil-component.scss',
})
export class AccueilComponent {


vehicules : vehicule[] = [
      { id: 1, name: "Voiture", emoji: "🚗", vitesse: "Normale", description: "La route classique, à son propre rythme." },
      { id: 2, name: "Moto", emoji: "🏍️", vitesse: "Rapide", description: "Liberté et adrénaline sur l'asphalte." },
      { id: 3, name: "Vélo", emoji: "🚲", vitesse: "Lente", description: "Prendre le temps d'apprécier chaque étape." },
      { id: 4, name: "Train", emoji: "🚂", vitesse: "Régulière", description: "Précis, fiable, toujours dans les rails." },
      { id: 5, name: "Fusée", emoji: "🚀", vitesse: "Extrême", description: "Pour ceux qui vont droit à l'essentiel." },
      { id: 6, name: "Voilier", emoji: "⛵", vitesse: "Paisible", description: "Naviguer au gré du vent et des opportunités." },
    ];
  }
