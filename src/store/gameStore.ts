import { create } from "zustand"

export type Role = "spy" | "villager"

export type Phase = "setup" | "deal" | "describe" | "vote" | "end"

export type Player = {
    id: number
    name: string
    role: Role
    keyword: string
    eliminated: boolean
}

type GameState = {
    players: Player[]
    phase: Phase
    currentPlayerIndex: number
    hideRole: boolean
    describeTime: number
    winner: "spy" | "villager" | null
    isAbortOpen: boolean
    isCategoryModalOpen: boolean
    isPeekOpen: boolean
    isDescribeTimerActive: boolean
    usedKeywordIds: string[]
    lastCategory: string | null
    selectedCategory: string | "all"

    setPlayers: (p: Player[]) => void
    setPhase: (p: Phase) => void
    nextPlayer: () => void
    resetTurn: () => void
    setHideRole: (v: boolean) => void
    setDescribeTime: (n: number) => void
    eliminatePlayer: (id: number) => void
    setWinner: (w: "spy" | "villager") => void
    resetGame: () => void
    openAbortModal: () => void
    closeAbortModal: () => void
    openCategoryModal: () => void
    closeCategoryModal: () => void
    openPeek: () => void
    closePeek: () => void
    setIsDescribeTimerActive: (b: boolean) => void
    addUsedKeywordId: (id: string) => void
    resetUsedKeywords: () => void
    setSelectedCategory: (c: string | "all") => void
    setLastCategory: (c: string | null) => void
}

export const useGameStore = create<GameState>((set) => ({
    players: [],
    phase: "setup",
    currentPlayerIndex: 0,
    hideRole: false,
    describeTime: 60,
    winner: null,
    isAbortOpen: false,
    isCategoryModalOpen: false,
    isPeekOpen: false,
    isDescribeTimerActive: false,
    usedKeywordIds: [],
    lastCategory: null,
    selectedCategory: "all",

    setPlayers: (players) => set({ players }),
    setPhase: (phase) => set({ phase }),

    nextPlayer: () =>
        set((s) => ({
            currentPlayerIndex: s.currentPlayerIndex + 1,
        })),

    resetTurn: () => set({ currentPlayerIndex: 0 }),

    setHideRole: (v) => set({ hideRole: v }),

    setDescribeTime: (n) => set({ describeTime: n }),

    eliminatePlayer: (id: number) =>
        set((s) => ({
            players: s.players.map((p) =>
                p.id === id ? { ...p, eliminated: true } : p
            ),
        })),

    setWinner: (w) => set({ winner: w }),

    resetGame: () =>
        set({
            players: [],
            phase: "setup",
            currentPlayerIndex: 0,
            winner: null,
            isAbortOpen: false,
            isCategoryModalOpen: false,
            isPeekOpen: false,
            isDescribeTimerActive: false,
            lastCategory: null,
        }),

    openAbortModal: () => set({ isAbortOpen: true }),
    closeAbortModal: () => set({ isAbortOpen: false }),

    openCategoryModal: () => set({ isCategoryModalOpen: true }),
    closeCategoryModal: () => set({ isCategoryModalOpen: false }),

    openPeek: () => set({ isPeekOpen: true }),
    closePeek: () => set({ isPeekOpen: false }),
    setIsDescribeTimerActive: (b) => set({ isDescribeTimerActive: b }),

    addUsedKeywordId: (id) =>
        set((s) => ({
            usedKeywordIds: [...s.usedKeywordIds, id].slice(-50),
        })),

    resetUsedKeywords: () => set({ usedKeywordIds: [] }),

    setSelectedCategory: (c) => set({ selectedCategory: c }),
    setLastCategory: (c) => set({ lastCategory: c }),
}))