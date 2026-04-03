import type { KeywordPair } from "../data/keywords"

export type GetNextPairConfig = {
    pairs: KeywordPair[]
    usedIds: string[]
    lastCategory: string | null
    selectedCategory: string | "all"
}

/**
 * Smart keyword selection engine.
 */
export function getNextPair({
    pairs,
    usedIds,
    lastCategory,
    selectedCategory,
}: GetNextPairConfig): KeywordPair {
    // Step 1: Filter by category if a specific one is selected
    const categoryFiltered =
        selectedCategory === "all"
            ? pairs
            : pairs.filter((p) => p.category === selectedCategory)

    // Fallback if category has no pairs (shouldn't happen with valid data)
    let pool = categoryFiltered.length > 0 ? categoryFiltered : pairs

    // Step 2: Anti-repeat rules
    const usedSet = new Set(usedIds)
    let available = pool.filter((p) => !usedSet.has(p.id))

    // Fallback: if all pairs in the pool are used, reset the available pool
    if (available.length === 0) {
        available = pool
    }

    // Step 3: Avoid same category as last round (if selectedCategory is "all")
    if (selectedCategory === "all" && lastCategory) {
        const differentCategory = available.filter(
            (p) => p.category !== lastCategory
        )
        // If we still have options after filtering out last category, use them
        if (differentCategory.length > 0) {
            available = differentCategory
        }
    }

    // Pick randomly from the final optimized pool
    const index = Math.floor(Math.random() * available.length)
    return available[index]
}

/**
 * Get all unique categories from a list of pairs.
 */
export function getCategories(pairs: KeywordPair[]): string[] {
    return [...new Set(pairs.map((p) => p.category))]
}
