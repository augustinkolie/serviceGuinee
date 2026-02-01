// Mock data for service details
export const SERVICE_DETAILS = {
    1: {
        id: 1,
        name: "Plomberie d'urgence",
        category: "Dépannage Rapide",
        basePrice: 150000,
        unit: "intervention",
        image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1200",
        description: "Service de plomberie d'urgence disponible 24h/24 et 7j/7 pour tous vos problèmes de fuites, débouchage et réparations urgentes.",
        duration: "1-2 heures",
        included: [
            "Déplacement inclus dans un rayon de 5km",
            "Diagnostic complet",
            "Réparation standard",
            "Garantie 30 jours sur les travaux",
            "Nettoyage après intervention"
        ],
        excluded: [
            "Pièces de rechange",
            "Travaux de rénovation complète",
            "Déplacement au-delà de 5km (5000 GNF/km supplémentaire)"
        ],
        provider: {
            id: "p1",
            name: "Mamadou Diallo",
            photo: "https://i.pravatar.cc/150?img=12",
            rating: 4.8,
            reviewCount: 127,
            completedServices: 156,
            verified: true,
            available: true,
            location: { lat: 9.6412, lng: -13.5784 },
            distance: 2.3,
            eta: "15-20 min"
        },
        availability: {
            urgent: true,
            schedule: {
                "Lundi": "08:00 - 18:00",
                "Mardi": "08:00 - 18:00",
                "Mercredi": "08:00 - 18:00",
                "Jeudi": "08:00 - 18:00",
                "Vendredi": "08:00 - 18:00",
                "Samedi": "09:00 - 14:00",
                "Dimanche": "Fermé"
            },
            nextAvailable: "Aujourd'hui à 14:00"
        },
        serviceArea: "Conakry et environs (rayon de 20km)",
        reviews: [
            {
                id: 1,
                author: "Fatoumata Bah",
                rating: 5,
                date: "2025-12-15",
                comment: "Excellent service ! Très professionnel et rapide. A réparé ma fuite en moins d'une heure.",
                avatar: "https://i.pravatar.cc/50?img=25"
            },
            {
                id: 2,
                author: "Ibrahima Sow",
                rating: 5,
                date: "2025-12-10",
                comment: "Travail impeccable, je recommande vivement. Prix très correct.",
                avatar: "https://i.pravatar.cc/50?img=33"
            },
            {
                id: 3,
                author: "Aissatou Diop",
                rating: 4,
                date: "2025-12-05",
                comment: "Bon service, ponctuel et efficace. Seul bémol : les pièces n'étaient pas incluses.",
                avatar: "https://i.pravatar.cc/50?img=45"
            }
        ]
    },
    2: {
        id: 2,
        name: "Réparation Électrique",
        category: "Dépannage Rapide",
        basePrice: 100000,
        unit: "heure",
        image: "https://images.unsplash.com/photo-1558402529-d2638a7023e9?auto=format&fit=crop&q=80&w=1200",
        description: "Électricien qualifié pour tous vos besoins en installation et réparation électrique. Intervention rapide et sécurisée.",
        duration: "1-3 heures",
        included: [
            "Diagnostic électrique complet",
            "Réparation de pannes courantes",
            "Test de sécurité",
            "Conseils de prévention",
            "Rapport d'intervention"
        ],
        excluded: [
            "Installation complète",
            "Matériel électrique",
            "Mise aux normes complète"
        ],
        provider: {
            id: "p2",
            name: "Ousmane Camara",
            photo: "https://i.pravatar.cc/150?img=15",
            rating: 4.9,
            reviewCount: 203,
            completedServices: 245,
            verified: true,
            available: true,
            location: { lat: 9.5370, lng: -13.6785 },
            distance: 3.7,
            eta: "20-25 min"
        },
        availability: {
            urgent: true,
            schedule: {
                "Lundi": "07:00 - 19:00",
                "Mardi": "07:00 - 19:00",
                "Mercredi": "07:00 - 19:00",
                "Jeudi": "07:00 - 19:00",
                "Vendredi": "07:00 - 19:00",
                "Samedi": "08:00 - 16:00",
                "Dimanche": "Sur rendez-vous"
            },
            nextAvailable: "Aujourd'hui à 15:30"
        },
        serviceArea: "Conakry, Dubréka, Coyah",
        reviews: [
            {
                id: 1,
                author: "Mohamed Keita",
                rating: 5,
                date: "2025-12-18",
                comment: "Très compétent et professionnel. A résolu mon problème de court-circuit rapidement.",
                avatar: "https://i.pravatar.cc/50?img=11"
            },
            {
                id: 2,
                author: "Mariama Sylla",
                rating: 5,
                date: "2025-12-12",
                comment: "Excellent travail ! Ponctuel et très soigneux. Je le recommande.",
                avatar: "https://i.pravatar.cc/50?img=28"
            }
        ]
    },
    3: {
        id: 3,
        name: "Serrurerie",
        category: "Dépannage Rapide",
        basePrice: 125000,
        unit: "intervention",
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200",
        description: "Service de serrurerie professionnel pour ouverture de porte, changement de serrure et sécurisation. Intervention rapide 24/7.",
        duration: "30-60 min",
        included: [
            "Déplacement inclus (5km)",
            "Ouverture sans dégât (si possible)",
            "Pettes fournitures",
            "Graissage mécanisme"
        ],
        excluded: [
            "Serrure de remplacement (sur devis)",
            "Porte blindée (sur devis)",
            "Intervention nuit (+50%)"
        ],
        provider: {
            id: "p1",
            name: "Mamadou Diallo",
            photo: "https://i.pravatar.cc/150?img=12",
            rating: 4.8,
            reviewCount: 127,
            completedServices: 156,
            verified: true,
            available: true,
            location: { lat: 9.6412, lng: -13.5784 },
            distance: 2.3,
            eta: "20-30 min"
        },
        availability: {
            urgent: true,
            schedule: {
                "Lundi": "24h/24",
                "Mardi": "24h/24",
                "Mercredi": "24h/24",
                "Jeudi": "24h/24",
                "Vendredi": "24h/24",
                "Samedi": "24h/24",
                "Dimanche": "24h/24"
            },
            nextAvailable: "Immédiat"
        },
        serviceArea: "Conakry et environs",
        reviews: [
            {
                id: 1,
                author: "Paul Camara",
                rating: 5,
                date: "2025-12-20",
                comment: "Sauvé ! Clé cassée dans la serrure, il est venu en 20 minutes.",
                avatar: "https://i.pravatar.cc/50?img=55"
            }
        ]
    },
    4: {
        id: 4,
        name: "Nettoyage Standard",
        category: "Services Ménagers",
        basePrice: 50000,
        unit: "heure",
        image: "/cleaning_service.png",
        description: "Service de nettoyage professionnel pour votre maison ou bureau. Équipe formée et matériel fourni.",
        duration: "2-4 heures",
        included: [
            "Dépoussiérage complet",
            "Nettoyage des sols",
            "Nettoyage des vitres",
            "Désinfection des surfaces",
            "Produits de nettoyage inclus"
        ],
        excluded: [
            "Nettoyage en profondeur",
            "Lavage de tapis",
            "Nettoyage extérieur"
        ],
        provider: {
            id: "p3",
            name: "Kadiatou Touré",
            photo: "https://i.pravatar.cc/150?img=20",
            rating: 4.7,
            reviewCount: 89,
            completedServices: 112,
            verified: true,
            available: true,
            location: { lat: 9.5092, lng: -13.7122 },
            distance: 1.8,
            eta: "10-15 min"
        },
        availability: {
            urgent: false,
            schedule: {
                "Lundi": "08:00 - 17:00",
                "Mardi": "08:00 - 17:00",
                "Mercredi": "08:00 - 17:00",
                "Jeudi": "08:00 - 17:00",
                "Vendredi": "08:00 - 17:00",
                "Samedi": "09:00 - 13:00",
                "Dimanche": "Fermé"
            },
            nextAvailable: "Demain à 09:00"
        },
        serviceArea: "Conakry centre",
        reviews: [
            {
                id: 1,
                author: "Amadou Barry",
                rating: 5,
                date: "2025-12-16",
                comment: "Très professionnelle et minutieuse. Ma maison est impeccable !",
                avatar: "https://i.pravatar.cc/50?img=8"
            },
            {
                id: 2,
                author: "Hawa Diallo",
                rating: 4,
                date: "2025-12-08",
                comment: "Bon travail dans l'ensemble. Quelques détails à améliorer mais satisfaite.",
                avatar: "https://i.pravatar.cc/50?img=35"
            }
        ]
    },
    5: {
        id: 5,
        name: "Lessive & Repassage",
        category: "Services Ménagers",
        basePrice: 75000,
        unit: "sac",
        image: "/laundry_service.png",
        description: "Service complet de blanchisserie : lavage, séchage, pliage et repassage. Vos vêtements traités avec soin.",
        duration: "24-48 heures",
        included: [
            "Lavage machine ou main",
            "Produits lessive premium",
            "Repassage soigneux",
            "Pliage et mise en sac"
        ],
        excluded: [
            "Nettoyage à sec (pressing)",
            "Tâches tenaces non garanties",
            "Réparations couture"
        ],
        provider: {
            id: "p3",
            name: "Kadiatou Touré",
            photo: "https://i.pravatar.cc/150?img=20",
            rating: 4.7,
            reviewCount: 89,
            completedServices: 112,
            verified: true,
            available: true,
            location: { lat: 9.5092, lng: -13.7122 },
            distance: 1.8,
            eta: "Collecte sous 1h"
        },
        availability: {
            urgent: false,
            schedule: {
                "Lundi": "08:00 - 18:00",
                "Mardi": "08:00 - 18:00",
                "Mercredi": "08:00 - 18:00",
                "Jeudi": "08:00 - 18:00",
                "Vendredi": "08:00 - 18:00",
                "Samedi": "09:00 - 14:00",
                "Dimanche": "Fermé"
            },
            nextAvailable: "Demain 09:00"
        },
        serviceArea: "Conakry centre",
        reviews: []
    },
    6: {
        id: 6,
        name: "Cuisine à domicile",
        category: "Services Ménagers",
        basePrice: 120000,
        unit: "repas",
        image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200",
        description: "Un chef à domicile pour préparer vos repas favoris. Cuisine guinéenne et internationale.",
        duration: "2-3 heures",
        included: [
            "Préparation du repas",
            "Service à table",
            "Nettoyage cuisine après",
            "Menu personnalisé"
        ],
        excluded: [
            "Achat des ingrédients (en supplément)",
            "Vaisselle des invités",
            "Boissons"
        ],
        provider: {
            id: "p5",
            name: "Chef Alpha",
            photo: "https://i.pravatar.cc/150?img=60",
            rating: 4.9,
            reviewCount: 45,
            completedServices: 60,
            verified: true,
            available: false,
            location: { lat: 9.6000, lng: -13.6000 },
            distance: 4.0,
            eta: "Sur réservation"
        },
        availability: {
            urgent: false,
            schedule: {
                "Lundi": "10:00 - 20:00",
                "Mardi": "10:00 - 20:00",
                "Mercredi": "10:00 - 20:00",
                "Jeudi": "10:00 - 20:00",
                "Vendredi": "10:00 - 22:00",
                "Samedi": "10:00 - 22:00",
                "Dimanche": "10:00 - 16:00"
            },
            nextAvailable: "Jeudi 19:00"
        },
        serviceArea: "Tout Conakry",
        reviews: []
    },
    7: {
        id: 7,
        name: "Garde d'enfants",
        category: "Aide à la personne",
        basePrice: 40000,
        unit: "heure",
        image: "https://images.unsplash.com/photo-1502086223501-7ea2443054f3?auto=format&fit=crop&q=80&w=1200",
        description: "Nounou expérimentée et douce pour garder vos enfants en toute sécurité. Jeux, aide aux devoirs et repas.",
        duration: "Min 2 heures",
        included: [
            "Surveillance active",
            "Jeux éducatifs",
            "Goûter/Repas (fournis par vous)",
            "Bain/Change"
        ],
        excluded: [
            "Ménage de la maison",
            "Courses",
            "Sortie extérieure (sauf accord)"
        ],
        provider: {
            id: "p6",
            name: "Amina Sow",
            photo: "https://i.pravatar.cc/150?img=44",
            rating: 5.0,
            reviewCount: 32,
            completedServices: 150,
            verified: true,
            available: true,
            location: { lat: 9.5500, lng: -13.6800 },
            distance: 3.1,
            eta: "30 min"
        },
        availability: {
            urgent: true,
            schedule: {
                "Lundi": "08:00 - 19:00",
                "Mardi": "08:00 - 19:00",
                "Mercredi": "08:00 - 19:00",
                "Jeudi": "08:00 - 19:00",
                "Vendredi": "08:00 - 23:00",
                "Samedi": "14:00 - 23:00",
                "Dimanche": "Sur demande"
            },
            nextAvailable: "Ce soir 19:00"
        },
        serviceArea: "Conakry centre et Ratoma",
        reviews: []
    },
    8: {
        id: 8,
        name: "Assistance Seniors",
        category: "Aide à la personne",
        basePrice: 45000,
        unit: "heure",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200",
        description: "Accompagnement bienveillant pour personnes âgées. Compagnie, aide aux déplacements, lecture et stimulation.",
        duration: "Min 1 heure",
        included: [
            "Compagnie et discussion",
            "Aide à la marche",
            "Rappel médicaments",
            "Préparation collation"
        ],
        excluded: [
            "Soins médicaux lourds",
            "Toilette complète (sauf aide)",
            "Ménage approfondi"
        ],
        provider: {
            id: "p6",
            name: "Amina Sow",
            photo: "https://i.pravatar.cc/150?img=44",
            rating: 5.0,
            reviewCount: 32,
            completedServices: 150,
            verified: true,
            available: true,
            location: { lat: 9.5500, lng: -13.6800 },
            distance: 3.1,
            eta: "30 min"
        },
        availability: {
            urgent: false,
            schedule: {
                "Lundi": "09:00 - 17:00",
                "Mardi": "09:00 - 17:00",
                "Mercredi": "09:00 - 17:00",
                "Jeudi": "09:00 - 17:00",
                "Vendredi": "09:00 - 17:00",
                "Samedi": "Fermé",
                "Dimanche": "Fermé"
            },
            nextAvailable: "Demain 10:00"
        },
        serviceArea: "Conakry",
        reviews: []
    },
    9: {
        id: 9,
        name: "Cours de Soutien",
        category: "Aide à la personne",
        basePrice: 60000,
        unit: "heure",
        image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=1200",
        description: "Soutien scolaire personnalisé pour primaire et collège. Mathématiques, Français et aide aux devoirs.",
        duration: "1-2 heures",
        included: [
            "Revue des leçons",
            "Exercices pratiques",
            "Méthodologie",
            "Suivi progression"
        ],
        excluded: [
            "Fournitures scolaires",
            "Livres spécialisés",
            "Cours niveau Lycée/Univ"
        ],
        provider: {
            id: "p7",
            name: "Prof. Barry",
            photo: "https://i.pravatar.cc/150?img=11",
            rating: 4.8,
            reviewCount: 56,
            completedServices: 200,
            verified: true,
            available: true,
            location: { lat: 9.6200, lng: -13.6000 },
            distance: 5.2,
            eta: "Sur RDV"
        },
        availability: {
            urgent: false,
            schedule: {
                "Lundi": "16:00 - 19:00",
                "Mardi": "16:00 - 19:00",
                "Mercredi": "14:00 - 19:00",
                "Jeudi": "16:00 - 19:00",
                "Vendredi": "16:00 - 19:00",
                "Samedi": "09:00 - 18:00",
                "Dimanche": "Fermé"
            },
            nextAvailable: "Mercredi 14:00"
        },
        serviceArea: "Conakry",
        reviews: []
    },
    10: {
        id: 10,
        name: "Maintenance Climatisation",
        category: "Dépannage Rapide",
        basePrice: 75000,
        unit: "unité",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1200",
        description: "Service de maintenance complet pour climatiseurs split et fenêtre. Nettoyage, vérification de gaz et performance.",
        duration: "45-60 min",
        included: [
            "Nettoyage filtres",
            "Nettoyage unité extérieure",
            "Vérification pression gaz",
            "Contrôle télécommande"
        ],
        excluded: [
            "Recharge gaz (sur devis)",
            "Réparation carte électronique",
            "Pièces de rechange"
        ],
        provider: {
            id: "p8",
            name: "Froid Express",
            photo: "https://i.pravatar.cc/150?img=52",
            rating: 4.6,
            reviewCount: 42,
            completedServices: 89,
            verified: true,
            available: true,
            location: { lat: 9.6100, lng: -13.5900 },
            distance: 3.5,
            eta: "1h"
        },
        availability: {
            urgent: false,
            schedule: { "Lundi": "08:00-18:00", "Samedi": "09:00-16:00" },
            nextAvailable: "Demain 08:00"
        },
        serviceArea: "Conakry",
        reviews: []
    },
    11: {
        id: 11,
        name: "Vitrerie Express",
        category: "Dépannage Rapide",
        basePrice: 200000,
        unit: "m²",
        image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200",
        description: "Remplacement de vitres cassées pour fenêtres, portes et baies vitrées. Intervention sécurisée et nettoyage inclus.",
        duration: "1-2 heures",
        included: [
            "Prise de mesures",
            "Verre standard 4mm",
            "Pose et joints",
            "Nettoyage débris verre"
        ],
        excluded: [
            "Verre sécurité/blindé",
            "Double vitrage (sur commande)",
            "Cadre aluminium neuf"
        ],
        provider: {
            id: "p9",
            name: "Alu-Glass Guinée",
            photo: "https://i.pravatar.cc/150?img=53",
            rating: 4.7,
            reviewCount: 28,
            completedServices: 110,
            verified: true,
            available: true,
            location: { lat: 9.6300, lng: -13.5800 },
            distance: 2.8,
            eta: "2h"
        },
        availability: {
            urgent: true,
            schedule: { "Lundi": "08:00-18:00", "Samedi": "09:00-14:00" },
            nextAvailable: "Aujourd'hui 16:00"
        },
        serviceArea: "Conakry",
        reviews: []
    },
    12: {
        id: 12,
        name: "Menuiserie (Réparation)",
        category: "Dépannage Rapide",
        basePrice: 150000,
        unit: "intervention",
        image: "https://images.unsplash.com/photo-1581141849291-1125c7b692b5?auto=format&fit=crop&q=80&w=1200",
        description: "Réparation rapide de mobilier, portes qui frottent, serrures de meubles et petits travaux de bois.",
        duration: "1-2 heures",
        included: [
            "Réglage charnières",
            "Réparation tiroirs",
            "Fixation étagères",
            "Petites fournitures"
        ],
        excluded: [
            "Fabrication meuble neuf",
            "Vernissage complet",
            "Gros bois d'oeuvre"
        ],
        provider: {
            id: "p10",
            name: "Maitre Bois",
            photo: "https://i.pravatar.cc/150?img=54",
            rating: 4.5,
            reviewCount: 15,
            completedServices: 45,
            verified: false,
            available: true,
            location: { lat: 9.6400, lng: -13.5700 },
            distance: 4.1,
            eta: "Demain"
        },
        availability: {
            urgent: false,
            schedule: { "Lundi": "09:00-17:00" },
            nextAvailable: "Demain 09:00"
        },
        serviceArea: "Kaloum, Dixinn",
        reviews: []
    },
    13: {
        id: 13,
        name: "Nettoyage Canapé",
        category: "Services Ménagers",
        basePrice: 60000,
        unit: "place",
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200",
        description: "Shampouinage et nettoyage vapeur pour redonner vie à vos canapés et fauteuils. Élimine tâches et odeurs.",
        duration: "1-2 heures",
        included: [
            "Aspiration profonde",
            "Traitement tâches",
            "Injection/Extraction",
            "Séchage rapide"
        ],
        excluded: [
            "Réparation déchirures",
            "Teinture tissu",
            "Déplacement > 10km"
        ],
        provider: {
            id: "p11",
            name: "Clean Sofa",
            photo: "https://i.pravatar.cc/150?img=55",
            rating: 4.9,
            reviewCount: 67,
            completedServices: 210,
            verified: true,
            available: true,
            location: { lat: 9.5800, lng: -13.6200 },
            distance: 3.0,
            eta: "Demain"
        },
        availability: {
            urgent: false,
            schedule: { "Lundi": "08:00-18:00" },
            nextAvailable: "Demain 10:00"
        },
        serviceArea: "Tout Conakry",
        reviews: []
    },
    14: {
        id: 14,
        name: "Désinfection & Fumigation",
        category: "Services Ménagers",
        basePrice: 300000,
        unit: "intervention",
        image: "https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&q=80&w=1200",
        description: "Traitement complet contre les nuisibles (cafards, moustiques, rats) et désinfection virale.",
        duration: "2-3 heures",
        included: [
            "Fumigation complète",
            "Gel anti-cafards",
            "Conseils prévention",
            "Produits certifiés"
        ],
        excluded: [
            "Nettoyage après passage",
            "Traitement termites (sur devis)",
            "Évacuation déchets"
        ],
        provider: {
            id: "p12",
            name: "Hygiène Plus",
            photo: "https://i.pravatar.cc/150?img=56",
            rating: 4.8,
            reviewCount: 90,
            completedServices: 340,
            verified: true,
            available: true,
            location: { lat: 9.6000, lng: -13.6000 },
            distance: 2.5,
            eta: "Sur RDV"
        },
        availability: {
            urgent: true,
            schedule: { "Lundi": "24h/24" },
            nextAvailable: "Cet après-midi"
        },
        serviceArea: "Conakry",
        reviews: []
    },
    15: {
        id: 15,
        name: "Jardinage & Entretien",
        category: "Services Ménagers",
        basePrice: 50000,
        unit: "heure",
        image: "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?auto=format&fit=crop&q=80&w=1200",
        description: "Entretien de vos espaces verts : tonte, taille, arrosage et nettoyage cour.",
        duration: "2-4 heures",
        included: [
            "Tonte pelouse",
            "Taille haies simples",
            "Ramassage feuilles",
            "Arrosage plantes"
        ],
        excluded: [
            "Élagage grands arbres",
            "Fourniture plantes/terre",
            "Évacuation gros déchets"
        ],
        provider: {
            id: "p13",
            name: "Moussa Jardin",
            photo: "https://i.pravatar.cc/150?img=57",
            rating: 4.4,
            reviewCount: 22,
            completedServices: 58,
            verified: false,
            available: true,
            location: { lat: 9.5500, lng: -13.6500 },
            distance: 4.5,
            eta: "Week-end"
        },
        availability: {
            urgent: false,
            schedule: { "Samedi": "08:00-18:00", "Dimanche": "08:00-14:00" },
            nextAvailable: "Samedi Prochain"
        },
        serviceArea: "Ratoma, Matoto",
        reviews: []
    },
    16: {
        id: 16,
        name: "Cours de Cuisine",
        category: "Aide à la personne",
        basePrice: 80000,
        unit: "séance",
        image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200",
        description: "Apprenez à cuisiner des plats locaux savoureux ou internationaux directement dans votre cuisine.",
        duration: "3 heures",
        included: [
            "Recettes détaillées",
            "Techniques de base",
            "Dégustation",
            "Conseils nutrition"
        ],
        excluded: [
            "Ingrédients (liste fournie)",
            "Matériel spécialisé",
            "Boissons"
        ],
        provider: {
            id: "p14",
            name: "Chef Mariam",
            photo: "https://i.pravatar.cc/150?img=58",
            rating: 5.0,
            reviewCount: 35,
            completedServices: 40,
            verified: true,
            available: true,
            location: { lat: 9.5200, lng: -13.7000 },
            distance: 6.0,
            eta: "Sur RDV"
        },
        availability: {
            urgent: false,
            schedule: { "Samedi": "10:00-18:00" },
            nextAvailable: "Samedi"
        },
        serviceArea: "Conakry",
        reviews: []
    },
    17: {
        id: 17,
        name: "Coiffure à Domicile",
        category: "Aide à la personne",
        basePrice: 50000,
        unit: "service",
        image: "https://images.unsplash.com/photo-1560066984-12186d3cab49?auto=format&fit=crop&q=80&w=1200",
        description: "Services de coiffure professionnels chez vous : coupes, tresses, brushing pour toute la famille.",
        duration: "1-3 heures",
        included: [
            "Coupe/Tressage",
            "Produits de base",
            "Nettoyage sommaire",
            "Conseils capillaires"
        ],
        excluded: [
            "Mèches (à fournir)",
            "Produits techniques chers",
            "Mariage (sur devis)"
        ],
        provider: {
            id: "p15",
            name: "Salon Mobile",
            photo: "https://i.pravatar.cc/150?img=59",
            rating: 4.6,
            reviewCount: 78,
            completedServices: 300,
            verified: true,
            available: true,
            location: { lat: 9.6300, lng: -13.5800 },
            distance: 1.5,
            eta: "1h"
        },
        availability: {
            urgent: true,
            schedule: { "Lundi": "09:00-20:00" },
            nextAvailable: "14:00"
        },
        serviceArea: "Conakry centre",
        reviews: []
    },
    18: {
        id: 18,
        name: "Massage Thérapeutique",
        category: "Aide à la personne",
        basePrice: 150000,
        unit: "heure",
        image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1200",
        description: "Massage relaxant ou thérapeutique à domicile. Idéal pour le stress, douleurs musculaires et fatigue.",
        duration: "60-90 min",
        included: [
            "Table de massage",
            "Huiles essentielles",
            "Musique douce",
            "Serviettes propres"
        ],
        excluded: [
            "Frais déplacement > 10km",
            "Soins médicaux",
            "Services non éthiques"
        ],
        provider: {
            id: "p16",
            name: "Zen Attitude",
            photo: "https://i.pravatar.cc/150?img=60",
            rating: 4.9,
            reviewCount: 50,
            completedServices: 120,
            verified: true,
            available: true,
            location: { lat: 9.5900, lng: -13.6100 },
            distance: 3.5,
            eta: "2h"
        },
        availability: {
            urgent: false,
            schedule: { "Lundi": "10:00-20:00" },
            nextAvailable: "Demain 17:00"
        },
        serviceArea: "Conakry",
        reviews: []
    }
};

// Simulated nearby providers for matching
export const NEARBY_PROVIDERS = [
    {
        id: "p1",
        name: "Mamadou Diallo",
        services: [1, 3],
        location: { lat: 9.6412, lng: -13.5784 },
        available: true
    },
    {
        id: "p2",
        name: "Ousmane Camara",
        services: [2],
        location: { lat: 9.5370, lng: -13.6785 },
        available: true
    },
    {
        id: "p3",
        name: "Kadiatou Touré",
        services: [4, 5, 6],
        location: { lat: 9.5092, lng: -13.7122 },
        available: true
    },
    {
        id: "p4",
        name: "Abdoulaye Bah",
        services: [7, 8],
        location: { lat: 9.5750, lng: -13.6500 },
        available: true
    }
];

// Calculate distance between two coordinates (Haversine formula)
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return distance;
};

export default SERVICE_DETAILS;
