import { Dog, Sparkles, Scissors, Cat, Bug } from 'lucide-vue-next';
import type { Component } from 'vue';

export interface Service {
    id: string;
    icon: Component;
    title: string;
    price: string;
    duration: string;
    shortDescription: string;
    longDescription: string;
    type: 'client' | 'dog';
}

export const services: Service[] = [
    {
        id: 'cocker-springer',
        icon: Scissors,
        title: "Cocker / Springer",
        price: "Dès 65€",
        duration: "Sur rendez-vous",
        shortDescription: "Épilation ou coupe ciseaux spécifique.",
        longDescription: "Prestation technique spécifique aux Cockers et Springers, comprenant l'épilation ou la coupe aux ciseaux adaptée aux besoins de leur pelage.",
        type: 'dog'
    },
    {
        id: 'spitz-nordique',
        icon: Scissors,
        title: "Spitz / Type Nordique",
        price: "Dès 60€",
        duration: "Sur rendez-vous",
        shortDescription: "Débourrage spécifique du sous-poil.",
        longDescription: "Soin particulier pour les Spitz et chiens de type nordique. Séparation et aération du pelage par un débourrage minutieux, tout en respectant leur sous-poil.",
        type: 'dog'
    },
    {
        id: 'coupe-griffes',
        icon: Cat,
        title: "Coupe de griffes",
        price: "10€",
        duration: "Rapide",
        shortDescription: "Comprend le soin des coussinets.",
        longDescription: "Pour le confort de sa marche, cette prestation inclut la coupe de ses griffes ainsi qu'un baume soin appliqué sur ses coussinets.",
        type: 'dog'
    },
    {
        id: 'soin-visage',
        icon: Sparkles,
        title: "Soin du visage",
        price: "12€",
        duration: "Rapide",
        shortDescription: "Nettoyage des yeux et des oreilles.",
        longDescription: "Le soin idéal entre deux bains pour rafraichir son visage, il nettoie en douceur le contour des yeux et le conduit de ses oreilles.",
        type: 'dog'
    },
    {
        id: 'demelage-complexe',
        icon: Dog,
        title: "Démêlage complexe",
        price: "15€",
        duration: "+30 min supp.",
        shortDescription: "Si de nombreux nœuds sont présents.",
        longDescription: "Un démêlage difficile demande du temps et de la patience pour ne pas heurter le chien. Ce forfait supplémentaire correspond à 30 minutes de travail.",
        type: 'dog'
    },
    {
        id: 'supplement-parasites',
        icon: Bug,
        title: "Supplément parasites",
        price: "7€",
        duration: "-",
        shortDescription: "Shampoing + désinfection du salon.",
        longDescription: "En cas de visite surprise de puces ou de tiques : traitement complet du chien (shampoing anti-parasites) ainsi que la désinfection nécessaire du salon.",
        type: 'dog'
    }
];
