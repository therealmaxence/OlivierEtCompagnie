import { Dog, Sparkles, Rocket } from 'lucide-vue-next';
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
        id: 'coupe-ciseaux-canin',
        icon: Dog,
        title: "Coupe Ciseaux Canin",
        price: "45€",
        duration: "30 minutes",
        shortDescription: "Une coupe aux ciseaux pour sublimer le pelage de votre compagnon avec douceur.",
        longDescription: "Offrez à votre compagnon une coupe d'exception entièrement réalisée aux ciseaux. Idéale pour les races à poils longs ou mi-longs, cette technique respecte la structure du poil et offre un rendu naturel et élégant. Inclut un bain, un séchage doux et une coupe des griffes.",
        type: 'dog'
    },
    {
        id: 'bain-soin',
        icon: Sparkles,
        title: "Bain & Soin Soyeux",
        price: "60€",
        duration: "60 minutes",
        shortDescription: "Bain relaxant, masque hydratant et démêlage en profondeur.",
        longDescription: "Un moment de pure détente pour votre chien. Ce soin complet comprend un bain relaxant avec des produits adaptés au pH de la peau de votre chien, un masque hydratant pour nourrir le poil en profondeur, et un démêlage méticuleux pour éliminer les nœuds sans douleur.",
        type: 'dog'
    },
    {
        id: 'soin',
        icon: Rocket,
        title: "Soin Premium",
        price: "90€",
        duration: "90 minutes",
        shortDescription: "Bain relaxant, masque hydratant et démêlage en profondeur.",
        longDescription: "Un moment de pure détente pour votre chien. Ce soin complet comprend un bain relaxant avec des produits adaptés au pH de la peau de votre chien, un masque hydratant pour nourrir le poil en profondeur, et un démêlage méticuleux pour éliminer les nœuds sans douleur.",
        type: 'dog'
    },
];
