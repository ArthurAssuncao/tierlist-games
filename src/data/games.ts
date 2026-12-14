import { Game, GamePlaying, TierList, validateGameRating } from "../types";

const horasMinutosToHoras = (horas: number, minutos: number): number => {
    return horas + minutos / 60;
};

export const tiers: TierList[] = [
    {
        id: "obra-de-arte",
        name: "Obra de Arte",
        icon: "🎨",
        color: "#8B4513", // Sienna
        order: 1,
        games: [],
    },
    {
        id: "incrivel",
        name: "Incrível",
        icon: "🎉",
        color: "#FFD700", // Gold
        order: 2,
        games: [],
    },
    {
        id: "otimo",
        name: "Ótimo",
        icon: "⭐",
        color: "#FF6347", // Tomato
        order: 3,
        games: [],
    },
    {
        id: "muito-bom",
        name: "Muito Bom",
        icon: "👍",
        color: "#1E90FF", // DodgerBlue
        order: 4,
        games: [],
    },
    {
        id: "bom",
        name: "Bom",
        icon: "✅",
        color: "#32CD32", // LimeGreen
        order: 5,
        games: [],
    },
    {
        id: "ruim",
        name: "Ruim",
        icon: "👎",
        color: "#808080", // Gray
        order: 6,
        games: [],
    },
    {
        id: "horrivel",
        name: "Desisti",
        icon: "💀",
        color: "#2F4F4F", // DarkSlateGray
        order: 7,
        games: [],
    },
];
// https://gamesdb.launchbox-app.com/
//www.steamgriddb.com/grid/623097
export const gamesPlaying: GamePlaying[] = [
    {
        name: "Beast of Reincarnation",
        imageUrl:
            "https://images.launchbox-app.com//ef29e959-935c-4235-b5bf-963726cc1ef5.jpg",
        startDate: new Date("2026-12-12"),
        genres: ["Action RPG"],
        tier: "playing",
        finished: false,
    },
    {
        name: "Final Fantasy XVI",
        imageUrl:
            "https://images.launchbox-app.com//e23ca7d0-e686-47c2-acbf-2bf74e50ffdd.jpg",
        startDate: new Date("2026-11-01"),
        genres: ["Action RPG"],
        tier: "playing",
        finished: false,
    },
];

const gamesObraDeArte: Game[] = [
    {
        name: "Nier:Automata Game of the YoRHa Edition",
        imageUrl:
            "https://images.launchbox-app.com//e7260e41-b12f-4c8a-b351-d44ee559e1ca.jpg",
        rating: 9.9,
        hours: 59,
        startDate: new Date("2024-04-20"),
        endDate: new Date("2024-05-03"),
        genres: ["Action RPG"],
        tier: "obra-de-arte",
        finished: true,
    },
    {
        name: "Clair Obscur: Expedition 33",
        imageUrl:
            "https://images.launchbox-app.com//9fd4edd1-a6ef-404a-b650-4051cdaad520.jpg",
        startDate: new Date("2026-09-26"),
        endDate: new Date("2026-10-31"),
        hours: horasMinutosToHoras(74, 40),
        rating: 9.7,
        genres: ["RPG de Turno"],
        tier: "obra-de-arte",
        finished: true,
    },
];

const gamesIncrivel: Game[] = [
    {
        name: "Katana Zero",
        imageUrl:
            "https://images.launchbox-app.com//3ba33970-9d8c-4d54-9d64-b727afbcc06c.jpg",
        rating: 9.5,
        hours: 7,
        startDate: new Date("2023-10-07"),
        endDate: new Date("2023-10-10"),
        genres: ["Plataforma 2D"],
        tier: "incrivel",
        finished: true,
    },
    {
        name: "Stellar Blade",
        imageUrl:
            "https://images.launchbox-app.com//81455452-ce78-4ec1-b116-da17cfe98597.jpg",
        rating: 9.5,
        hours: horasMinutosToHoras(46, 7),
        startDate: new Date("2026-08-15"),
        endDate: new Date("2026-09-02"),
        genres: ["Action RPG"],
        tier: "incrivel",
        finished: true,
    },
];

const gamesOtimo: Game[] = [
    {
        name: "Dragon's Dogma: Dark Arisen",
        imageUrl:
            "https://images.launchbox-app.com//8c78579f-09d5-49a3-bf02-00ef6137f46d.jpg",
        rating: 8.5,
        hours: 170,
        startDate: new Date("2023-10-11"),
        endDate: new Date("2023-12-26"),
        genres: ["Action RPG"],
        tier: "otimo",
        finished: true,
    },
    {
        name: "Halo: Reach",
        imageUrl:
            "https://images.launchbox-app.com//d493eed5-145e-4972-a2a1-5822b81f97a7.png",
        rating: 8.5,
        hours: 15,
        startDate: new Date("2023-09-08"),
        endDate: new Date("2023-09-26"),
        genres: ["FPS"],
        tier: "otimo",
        finished: true,
    },
    {
        name: "Metal Gear Rising: Revengeance",
        imageUrl:
            "https://images.launchbox-app.com//94802483-f2e6-490f-a43a-2fccee248e21.jpg",
        rating: 8.4,
        hours: horasMinutosToHoras(13, 53),
        startDate: new Date("2023-09-08"),
        endDate: new Date("2023-09-26"),
        genres: ["Hack and Slash"],
        tier: "otimo",
        finished: true,
    },
    {
        name: "ENDER LILIES: Quietus of the Knights",
        imageUrl:
            "https://images.launchbox-app.com//a3006949-fac2-4adf-ab35-dc61960ff6f5.jpg",
        rating: 8.6,
        hours: horasMinutosToHoras(26, 16),
        startDate: new Date("2024-12-08"),
        endDate: new Date("2024-12-21"),
        genres: ["Metroidvania"],
        tier: "otimo",
        finished: true,
    },
    {
        name: "ENDER MAGNOLIA: Bloom in the Mist",
        imageUrl:
            "https://images.launchbox-app.com//ce2eb237-7b66-4cca-bdb7-27a39e2b5efe.jpg",
        rating: 8,
        hours: horasMinutosToHoras(23, 33),
        startDate: new Date("2024-09-23"),
        endDate: new Date("2025-10-30"),
        genres: ["Metroidvania"],
        tier: "otimo",
        finished: true,
    },
    {
        name: "Titanfall 2",
        imageUrl:
            "https://images.launchbox-app.com//691c1358-6d96-440b-9c23-c7aa9186c3c9.jpg",
        rating: 8.3,
        hours: 9.4,
        startDate: new Date("2025-12-22"),
        endDate: new Date("2026-01-04"),
        genres: ["FPS"],
        tier: "otimo",
        finished: true,
    },
    {
        name: "Code Vein",
        imageUrl:
            "https://images.launchbox-app.com//da8150ef-a380-40bd-a75d-b0d614aa074d.jpg",
        rating: 8.2,
        hours: 52.5,
        startDate: new Date("2026-02-19"),
        endDate: new Date("2026-03-07"),
        genres: ["Soulslike"],
        tier: "otimo",
        finished: true,
    },
    {
        name: "AI Limit",
        imageUrl:
            "https://images.launchbox-app.com//cb7fd360-4a87-496e-8cc5-9948bd4eecf0.png",
        rating: 8.5,
        hours: 44.9,
        startDate: new Date("2026-04-04"),
        endDate: new Date("2026-05-07"),
        genres: ["Soulslike"],
        tier: "otimo",
        finished: true,
    },
    {
        name: "Nier Replicant",
        imageUrl:
            "https://images.launchbox-app.com//a7ab7288-3885-4ad0-8248-8a9c534d5fa9.jpg",
        rating: 8.0,
        hours: 58.1,
        startDate: new Date("2026-05-09"),
        endDate: new Date("2026-08-15"),
        genres: ["Action RPG"],
        tier: "otimo",
        finished: true,
    },
    {
        name: "WUCHANG: Fallen Feathers",
        imageUrl:
            "https://images.launchbox-app.com//9a3a021d-fe59-4cf9-82d9-08fcf1a86fff.jpg",
        startDate: new Date("2026-09-02"),
        endDate: new Date("2026-09-20"),
        genres: ["Soulslike"],
        tier: "otimo",
        finished: true,
        rating: 8.4,
        hours: horasMinutosToHoras(54, 41),
    },
];

const gamesMuitoBom: Game[] = [
    {
        name: "Diablo III",
        imageUrl:
            "https://images.launchbox-app.com//ab1c3f38-b087-43c3-904a-679cc19fe5e3.jpg",
        rating: 7,
        hours: horasMinutosToHoras(30, 0),
        startDate: new Date("2023"),
        endDate: new Date("2023"),
        genres: ["Action RPG"],
        tier: "muito-bom",
        finished: true,
    },
    {
        name: "Halo: Combat Evolved",
        imageUrl:
            "https://images.launchbox-app.com//6d91d38f-12a0-4420-a893-776d654af4c3.jpg",
        rating: 7,
        hours: horasMinutosToHoras(12, 0),
        startDate: new Date("2010"),
        endDate: new Date("2010"),
        genres: ["FPS"],
        tier: "muito-bom",
        finished: true,
    },
    {
        name: "Halo 3",
        imageUrl:
            "https://gamesdb-images.launchbox.gg/r2_b19db69e-0d1b-4bcc-929d-41f283e402d1.jpg",
        rating: 7.5,
        hours: horasMinutosToHoras(6, 30),
        startDate: new Date("2024"),
        endDate: new Date("2024"),
        genres: ["FPS"],
        tier: "muito-bom",
        finished: true,
    },
    {
        name: "Halo 4",
        imageUrl:
            "https://gamesdb-images.launchbox.gg/r2_08d49d5c-88df-400d-af91-d145933ff44f.jpg",
        rating: 7.4,
        hours: 14.4,
        startDate: new Date("2024"),
        endDate: new Date("2024"),
        genres: ["FPS"],
        tier: "muito-bom",
        finished: true,
    },
    {
        name: "CRYMACHINA",
        imageUrl:
            "https://images.launchbox-app.com//1f30e0f2-a35a-41cb-bb21-f046f99d9fd2.jpg",
        rating: 7.8,
        hours: horasMinutosToHoras(25, 17),
        startDate: new Date("2024"),
        endDate: new Date("2024"),
        genres: ["Action RPG"],
        tier: "muito-bom",
        finished: true,
    },
    {
        name: "Astral Chain",
        imageUrl:
            "https://images.launchbox-app.com//827f545a-d9d9-4a14-8bd0-eacffeae00b2.jpg",
        rating: 7.5,
        hours: horasMinutosToHoras(37, 47),
        startDate: new Date("2025"),
        endDate: new Date("2025"),
        genres: ["Action RPG"],
        tier: "muito-bom",
        finished: true,
    },
    {
        name: "Ultra Age",
        imageUrl:
            "https://images.launchbox-app.com//b142d511-3009-4644-b731-8d6cb69717d0.jpg",
        rating: 7.4,
        hours: 12.4,
        startDate: new Date("2025"),
        endDate: new Date("2025-11-20"),
        genres: ["Action RPG"],
        tier: "muito-bom",
        finished: true,
    },
    {
        name: "Soulstice",
        imageUrl:
            "https://gamesdb-images.launchbox.gg/r2_8233e262-2bb8-4eca-8bfb-91dbd7c8c96e.jpg",
        rating: 7.6,
        hours: 12.4,
        startDate: new Date("2025-11-21"),
        endDate: new Date("2025-12-21"),
        genres: ["Hack and Slash"],
        tier: "muito-bom",
        finished: true,
    },
    {
        name: "Afterimage",
        imageUrl:
            "https://images.launchbox-app.com//2f051afe-6e78-43a4-a248-414aa4ccdb13.png",
        rating: 7,
        hours: horasMinutosToHoras(42 + 1, 25 + 19),
        startDate: new Date("2025"),
        endDate: new Date("2025-04-07"),
        genres: ["Metroidvania"],
        tier: "muito-bom",
        finished: true,
    },
    {
        name: "The Devil Within: Satgat",
        imageUrl:
            "https://images.launchbox-app.com//26784299-eaab-49dc-ae39-b59b3710b74a.jpg",
        rating: 7.1,
        hours: 22.9,
        startDate: new Date("2026-01-24"),
        endDate: new Date("2026-02-03"),
        genres: ["Metroidvania"],
        tier: "muito-bom",
        finished: true,
    },
    {
        name: "Batman Arkham Asylum",
        imageUrl:
            "https://images.launchbox-app.com//1213dc6d-b4af-4dd9-89bf-f8488f7a980f.jpg",
        rating: 7.0,
        hours: 14.4,
        startDate: new Date("2026-03-09"),
        endDate: new Date("2026-03-20"),
        genres: ["Aventura"],
        tier: "muito-bom",
        finished: true,
    },
    {
        name: "Steelrising",
        imageUrl:
            "https://images.launchbox-app.com//1b6c0c27-b91f-42bd-9a0a-71a69178b639.jpg",
        rating: 7.5,
        hours: 32.2,
        startDate: new Date("2026-03-20"),
        endDate: new Date("2026-04-04"),
        genres: ["Soulslike"],
        tier: "muito-bom",
        finished: true,
    },
];

const gamesBom: Game[] = [
    {
        name: "Dynasty Warriors 8 Empires",
        imageUrl:
            "https://images.launchbox-app.com//42edc2e2-aea8-4ad0-ad52-b2a8e66aa79f.jpg",
        rating: 6,
        hours: 20,
        startDate: new Date("2023"),
        endDate: new Date("2023"),
        genres: ["Musou"],
        tier: "bom",
        finished: true,
    },
    {
        name: "Mortal Kombat 11",
        imageUrl:
            "https://images.launchbox-app.com//57877895-5ca7-4a8b-98bd-cc74f5a670f5.png",
        rating: 6,
        hours: 6,
        startDate: new Date("2023"),
        endDate: new Date("2023"),
        genres: ["Luta"],
        tier: "bom",
        finished: true,
    },
    {
        name: "Halo 3: ODST",
        imageUrl:
            "https://images.launchbox-app.com//59b494b6-34ee-49dc-aa74-32a5f148375e.jpg",
        rating: 6.2,
        hours: 10,
        startDate: new Date("2024"),
        endDate: new Date("2024"),
        genres: ["FPS"],
        tier: "bom",
        finished: true,
    },
    {
        name: "Megaman X4",
        imageUrl:
            "https://cdn2.steamgriddb.com/thumb/60f2ed2c0c897d831f8c3feb435a4018.png",
        rating: 6,
        hours: 7,
        startDate: new Date("2025"),
        endDate: new Date("2025"),
        genres: ["Plataforma 2D"],
        tier: "bom",
        finished: true,
    },
    {
        name: "Tower Hunter: Erza's Trial",
        imageUrl:
            "https://images.launchbox-app.com//1988d10c-30bd-43cc-9613-8a0198d3470c.jpg",
        rating: 6,
        hours: 7.5,
        startDate: new Date("2024"),
        endDate: new Date("2024"),
        genres: ["Metroidvania"],
        tier: "bom",
        finished: true,
    },
    {
        name: "Lost Epic",
        imageUrl:
            "https://images.launchbox-app.com//2747f48e-0fe0-4d45-9fb5-4687d72834ce.jpg",
        rating: 6.8,
        hours: 20,
        startDate: new Date("2025"),
        endDate: new Date("2025"),
        genres: ["Metroidvania"],
        tier: "bom",
        finished: true,
    },
    {
        name: "Mass Effect",
        imageUrl:
            "https://images.launchbox-app.com//7a90eb15-e051-4a7f-a023-86523ba8d173.jpg",
        rating: 6.9,
        hours: 36.8,
        startDate: new Date("2026-01-06"),
        endDate: new Date("2026-01-24"),
        genres: ["Action RPG", "FPS"],
        tier: "bom",
        finished: true,
    },
    {
        name: "Reynatis",
        imageUrl:
            "https://images.launchbox-app.com//78756ccf-d07e-476b-880e-48ceee2fd414.png",
        rating: 6.0,
        hours: 20,
        startDate: new Date("2025"),
        endDate: new Date("2025"),
        genres: ["Action RPG"],
        tier: "bom",
        finished: true,
    },
    {
        name: "Anomaly Agent",
        imageUrl:
            "https://gamesdb-images.launchbox.gg/r2_64c06f40-57bd-4bf0-9b6a-5ab6f458a756.jpg",
        rating: 6.5,
        hours: 6.8,
        startDate: new Date("2026-02-05"),
        endDate: new Date("2026-02-17"),
        genres: ["Plataforma 2D"],
        tier: "bom",
        finished: true,
    },
    {
        name: "Final Fantasy XIII",
        imageUrl:
            "https://images.launchbox-app.com//90578bfa-e537-4345-8e1a-7301228b12f1.jpg",
        startDate: new Date("2025-05-06"),
        endDate: new Date("2025-05-30"),
        genres: ["RPG de Turno"],
        rating: 6.0,
        hours: 51.4,
        tier: "bom",
        finished: false,
    },
    {
        name: "ReSetna",
        imageUrl:
            "https://cdn2.steamgriddb.com/thumb/f17530e3987b3450f706907382d220e2.jpg",
        startDate: new Date("2026-12-08"),
        endDate: new Date("2025-12-11"),
        genres: ["Metroidvania"],
        rating: 6.0,
        hours: 9.0,
        tier: "bom",
        finished: true,
    },
];

const gamesRuim: Game[] = [
    {
        name: "Halo 2",
        imageUrl:
            "https://images.launchbox-app.com//91e0c700-306d-4c82-b296-3f02312abccd.jpg",
        rating: 5,
        hours: 20,
        startDate: new Date("2024"),
        endDate: new Date("2024"),
        genres: ["FPS"],
        tier: "ruim",
        finished: true,
    },
    {
        name: "Devil May Cry",
        imageUrl:
            "https://images.launchbox-app.com//1575a285-7070-4897-81d4-6ab1086f1645.jpg",
        rating: 5.5,
        hours: horasMinutosToHoras(14, 52),
        startDate: new Date("2025"),
        endDate: new Date("2025-03-16"),
        genres: ["Hack and Slash"],
        tier: "ruim",
        finished: true,
    },
    {
        name: "Megaman X",
        imageUrl:
            "https://m.media-amazon.com/images/I/71RKjZUwdRS._AC_SY879_.jpg",
        rating: 5,
        hours: 4,
        startDate: new Date("2025"),
        endDate: new Date("2025"),
        genres: ["Plataforma 2D"],
        tier: "ruim",
        finished: true,
    },
    {
        name: "Digimon World 3",
        imageUrl:
            "https://gamesdb-images.launchbox.gg/r2_d539e8e0-6b27-4ef4-8c93-a92490c6ce8b.jpg",
        rating: 4,
        hours: 24,
        startDate: new Date("2025"),
        endDate: new Date("2025"),
        genres: ["RPG de Turno"],
        tier: "ruim",
        finished: true,
    },
];

const gamesHorrivel: Game[] = [
    {
        name: "Kingdoms of Amalur: Reckoning",
        imageUrl:
            "https://images.launchbox-app.com//b559b1aa-14e2-4f17-8de2-3cd51320a023.jpg",
        rating: 2,
        hours: 35,
        startDate: new Date("2024-04-04"),
        endDate: new Date("2024-04-16"),
        genres: ["Action RPG"],
        tier: "horrivel",
        finished: false,
    },
    {
        name: "Castlevania: Lords of Shadow",
        imageUrl:
            "https://images.launchbox-app.com//83bd7eca-9dc8-4732-9ab5-279f701489b7.jpg",
        rating: 2.9,
        hours: 1.95,
        startDate: new Date("2025-02-18"),
        endDate: new Date("2025-02-19"),
        genres: ["Hack and Slash"],
        tier: "horrivel",
        finished: false,
    },
];

export const sortGamesByRating = (games: Game[]): Game[] => {
    return games.sort((a, b) => b.rating - a.rating);
};

export const sortGamesByDateEnd = (games: Game[]): Game[] => {
    return [...games].sort((a, b) => {
        // Ambos têm data
        if (a.endDate && b.endDate) {
            const dateDiff = a.endDate.getTime() - b.endDate.getTime();
            if (dateDiff !== 0) return dateDiff;
            return a.rating - b.rating; // Se datas iguais, ordena por rating
        }

        // Apenas 'a' tem data (a vem primeiro)
        if (a.endDate && !b.endDate) return -1;

        // Apenas 'b' tem data (b vem primeiro)
        if (!a.endDate && b.endDate) return 1;

        // Nenhum tem data - ordena por rating
        return a.rating - b.rating;
    });
};

export const games: Game[] = [
    ...sortGamesByDateEnd(gamesObraDeArte),
    ...sortGamesByDateEnd(gamesIncrivel),
    ...sortGamesByDateEnd(gamesOtimo),
    ...sortGamesByDateEnd(gamesMuitoBom),
    ...sortGamesByDateEnd(gamesBom),
    ...sortGamesByDateEnd(gamesRuim),
    ...sortGamesByDateEnd(gamesHorrivel),
];

const validarGames = (): void => {
    games.forEach((game) => {
        if (!validateGameRating(game)) {
            console.log("Game rating não é válido:", game.name);
        }
    });
};

validarGames();

// Função para distribuir os jogos nas tiers
export const getGamesByTier = (): TierList[] => {
    const tiersCopy = JSON.parse(JSON.stringify(tiers)) as TierList[];
    const playingGames: Game[] = [];

    games.forEach((game) => {
        if (game.tier === "playing") {
            playingGames.push(game);
        } else {
            const tier = tiersCopy.find((t) => t.id === game.tier);
            if (tier) {
                tier.games.push(game);
            }
        }
    });

    return tiersCopy;
};

export const getPlayingGames = (): GamePlaying[] => {
    return gamesPlaying;
};
