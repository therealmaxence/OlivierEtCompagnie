import { Dog, Scissors, Cat, Bug, Heart, Smile } from 'lucide-vue-next';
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
        id: 'debourrage',
        icon: Scissors,
        title: "Débourrage",
        price: "Dès 60€",
        duration: "Sur rendez-vous",
        shortDescription: "Débourrage spécifique du sous-poil.",
        longDescription: "Séparation et aération du pelage par un débourrage minutieux, tout en respectant leur sous-poil.",
        type: 'dog'
    },
    {
        id: 'samoyede',
        icon: Dog,
        title: "Spécial Samoyède",
        price: "Voir tarifs",
        duration: "2h30 - 3h30",
        shortDescription: "Forfaits d'entretien régulier et remise à neuf adaptés au sous-poil unique du Samoyède. Soin profond inclus.",
        longDescription: "Le sous-poil du Samoyède demande une attention particulière. Pour le bien-être de votre chien et pour lisser votre budget annuel, le salon propose des forfaits d'entretien régulier après une première remise à neuf.",
        type: 'dog'
    },
    {
        id: 'soin-pelage',
        icon: Heart,
        title: "Soin profond du pelage",
        price: "7€ à 12€",
        duration: "Rapide",
        shortDescription: "Soin profond, nourrissant et protecteur pour le poil.",
        longDescription: "Un soin profond ciblé appliqué sur l'ensemble du pelage pour nourrir le poil en profondeur, lui redonner son éclat et sa douceur, tout en facilitant le brossage. Tarif de 7€ à 12€ selon la taille de votre compagnon.",
        type: 'dog'
    },
    {
        id: 'forfait-chiot',
        icon: Smile,
        title: "Forfait Découverte Chiot",
        price: "25€",
        duration: "30 - 45 min",
        shortDescription: "Première bulle de douceur (- de 6 mois).",
        longDescription: "Une séance découverte ultra douce pour familiariser votre chiot au toilettage. Une expérience ludique, sans stress et parfaitement adaptée à son âge.",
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
        shortDescription: "Shampoing complet + désinfection du salon.",
        longDescription: "En cas de visite surprise de puces ou de tiques : traitement complet du chien (shampoing anti-parasites) ainsi que la désinfection nécessaire du salon.",
        type: 'dog'
    }
];
