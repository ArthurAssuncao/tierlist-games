import { useMemo, useState } from "react";
import {
    FaGamepad,
    FaClock,
    FaTrophy,
    FaFilter,
    FaChevronDown,
    FaChevronUp,
} from "react-icons/fa";

import { Game, GameGenre } from "../types";
import { formatHours } from "../util/util";

export type GameTier = "S" | "A" | "B" | "C" | "D" | "playing";

interface GenreStatsProps {
    games: Game[];
}

interface GenreMetric {
    genre: GameGenre;
    totalHours: number;
    gameCount: number;
    gamesList: Game[]; // Guardamos a lista de jogos do gênero
}

export const GenreStats: React.FC<GenreStatsProps> = ({ games }) => {
    const [selectedYear, setSelectedYear] = useState<string>("all");
    // Estado para controlar qual gênero está com a lista expandida
    const [expandedGenre, setExpandedGenre] = useState<GameGenre | null>(null);

    const availableYears = useMemo(() => {
        const yearsSet = new Set<number>();
        games.forEach((game) => {
            if (game.endDate) {
                const year = new Date(game.endDate).getUTCFullYear();
                if (!isNaN(year)) yearsSet.add(year);
            }
        });
        return Array.from(yearsSet).sort((a, b) => b - a);
    }, [games]);

    const stats = useMemo(() => {
        const filteredGames = games.filter((game) => {
            if (selectedYear === "all") return true;
            if (!game.endDate) return false;
            return (
                new Date(game.endDate).getUTCFullYear().toString() ===
                selectedYear
            );
        });

        const metricsMap: Partial<
            Record<
                GameGenre,
                { hours: number; count: number; gamesList: Game[] }
            >
        > = {};

        filteredGames.forEach((game) => {
            if (!game.genres || game.genres.length === 0) return;

            game.genres.forEach((genre) => {
                if (!metricsMap[genre]) {
                    metricsMap[genre] = { hours: 0, count: 0, gamesList: [] };
                }
                metricsMap[genre]!.hours += game.hours || 0;
                metricsMap[genre]!.count += 1;
                metricsMap[genre]!.gamesList.push(game);
            });
        });

        const result: GenreMetric[] = Object.entries(metricsMap).map(
            ([genre, data]) => ({
                genre: genre as GameGenre,
                totalHours: data.hours,
                gameCount: data.count,
                // Ordena os jogos do gênero por quem tem mais horas jogadas
                gamesList: data.gamesList.sort((a, b) => b.hours - a.hours),
            }),
        );

        return result.sort((a, b) => b.totalHours - a.totalHours);
    }, [games, selectedYear]);

    const maxHours = useMemo(() => {
        return stats.length > 0
            ? Math.max(...stats.map((s) => s.totalHours))
            : 1;
    }, [stats]);

    const toggleGenreExpand = (genre: GameGenre) => {
        setExpandedGenre((prev) => (prev === genre ? null : genre));
    };

    return (
        <div className="w-full bg-gray-900/80 border border-gray-800 rounded-2xl p-4 md:p-6 backdrop-blur-md shadow-xl">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-800 mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl">
                        <FaTrophy className="text-xl" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">
                            Gêneros Mais Jogados
                        </h2>
                        <p className="text-xs text-gray-400">
                            Estatísticas acumuladas de horas e títulos
                        </p>
                    </div>
                </div>

                {/* Filtro por Ano */}
                <div className="flex items-center gap-2 bg-gray-950 px-3 py-1.5 rounded-xl border border-gray-800 self-end sm:self-auto">
                    <FaFilter className="text-gray-400 text-xs" />
                    <select
                        value={selectedYear}
                        onChange={(e) => {
                            setSelectedYear(e.target.value);
                            setExpandedGenre(null); // Reseta a lista aberta ao trocar de ano
                        }}
                        className="bg-transparent text-sm text-gray-200 focus:outline-none cursor-pointer font-medium"
                    >
                        <option value="all" className="bg-gray-900 text-white">
                            Todos os anos
                        </option>
                        {availableYears.map((year) => (
                            <option
                                key={year}
                                value={year.toString()}
                                className="bg-gray-900 text-white"
                            >
                                {year}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Lista de Gêneros */}
            {stats.length === 0 ? (
                <div className="text-center py-8 text-gray-500 text-sm">
                    Nenhum registro encontrado para este período.
                </div>
            ) : (
                <div className="flex flex-col gap-5">
                    {stats.map((item, index) => {
                        const percentage = (item.totalHours / maxHours) * 100;
                        const isExpanded = expandedGenre === item.genre;

                        return (
                            <div
                                key={item.genre}
                                className="flex flex-col gap-2 bg-gray-950/40 p-3 rounded-xl border border-gray-800/60 transition-all"
                            >
                                <div className="flex items-center justify-between text-sm flex-wrap gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold text-gray-500 w-5">
                                            #{index + 1}
                                        </span>
                                        <span className="font-semibold text-gray-200">
                                            {item.genre}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs">
                                        <span className="flex items-center gap-1 text-gray-400">
                                            <FaGamepad className="text-blue-400" />
                                            <strong className="text-gray-200">
                                                {item.gameCount}
                                            </strong>{" "}
                                            {item.gameCount === 1
                                                ? "jogo"
                                                : "jogos"}
                                        </span>
                                        <span className="flex items-center gap-1 text-gray-400">
                                            <FaClock className="text-indigo-400" />
                                            <strong className="text-gray-200">
                                                {item.totalHours.toFixed(1)}
                                            </strong>
                                            h
                                        </span>

                                        {/* Botão Ver Jogos */}
                                        <button
                                            onClick={() =>
                                                toggleGenreExpand(item.genre)
                                            }
                                            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-800 hover:bg-gray-750 text-blue-400 hover:text-blue-300 font-medium transition-colors border border-gray-700/60 cursor-pointer ml-1"
                                        >
                                            <span>
                                                {isExpanded
                                                    ? "Ocultar"
                                                    : "Ver jogos"}
                                            </span>
                                            {isExpanded ? (
                                                <FaChevronUp className="text-[10px]" />
                                            ) : (
                                                <FaChevronDown className="text-[10px]" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Barra de Progresso Visual */}
                                <div className="w-full bg-gray-950 h-2.5 rounded-full overflow-hidden border border-gray-800/80 p-0.5">
                                    <div
                                        className="h-full bg-linear-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                                        style={{
                                            width: `${Math.max(percentage, 3)}%`,
                                        }}
                                    />
                                </div>

                                {/* Sublista de Jogos Expandida */}
                                {isExpanded && (
                                    <div className="mt-2 pt-3 border-t border-gray-800/80 flex flex-col gap-2">
                                        <span className="text-xs font-semibold text-gray-400 mb-1">
                                            Títulos em {item.genre}:
                                        </span>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                                            {item.gamesList.map((game) => (
                                                <div
                                                    key={game.name}
                                                    className="flex items-center gap-2.5 p-2 rounded-lg bg-gray-900 border border-gray-800 hover:border-gray-700 transition-colors"
                                                >
                                                    <img
                                                        src={game.imageUrl}
                                                        alt={game.name}
                                                        className="w-8 h-10 object-cover rounded shrink-0 bg-gray-800"
                                                    />
                                                    <div className="flex flex-col min-w-0 flex-1">
                                                        <span
                                                            className="text-xs font-semibold text-gray-200 truncate"
                                                            title={game.name}
                                                        >
                                                            {game.name}
                                                        </span>
                                                        <span className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                                                            <FaClock className="text-indigo-400 text-[10px]" />
                                                            {formatHours(
                                                                game.hours,
                                                            )}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};
