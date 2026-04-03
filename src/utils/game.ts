import type { Player } from "../store/gameStore"
import { KEYWORDS } from "../data/keywords"
import { getNextPair } from "./keywordEngine"

type GenerateResult = {
    players: Player[]
    pairId: string
    pairCategory: string
}

/**
 * Generate a game round: assign roles and keywords to players.
 *
 * @param players          - Array of players (role/keyword will be overwritten)
 * @param spyCount         - Number of spies to assign
 * @param usedIds          - Recently used keyword pair IDs to avoid repeats
 * @param lastCategory     - Category used in the previous round
 * @param selectedCategory - Selected category by the user, or "all"
 * @returns                - Updated players, pair ID, and category used
 */
export function generateGame(
    players: Player[],
    spyCount: number,
    usedIds: string[] = [],
    lastCategory: string | null = null,
    selectedCategory: string | "all" = "all"
): GenerateResult {
    // Smart selection logic
    const pair = getNextPair({
        pairs: KEYWORDS,
        usedIds,
        lastCategory,
        selectedCategory,
    })
    
    const [villagerWord, spyWord] = pair.words

    // Assign roles using Fisher-Yates shuffle for uniform distribution
    const indices = Array.from({ length: players.length }, (_, i) => i)

    for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[indices[i], indices[j]] = [indices[j], indices[i]]
    }

    const spyIndices = new Set(indices.slice(0, spyCount))

    return {
        players: players.map((p, i) => {
            const isSpy = spyIndices.has(i)
            return {
                ...p,
                role: isSpy ? "spy" : "villager",
                keyword: isSpy ? spyWord : villagerWord,
            }
        }),
        pairId: pair.id,
        pairCategory: pair.category,
    }
}