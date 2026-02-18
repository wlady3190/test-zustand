import { create } from 'zustand'

interface BearState {
    blackBears: number,
    polarBear: number,
    pandaBear: number
    increaseBlackBears: (by: number) => void
}

export const useBearStore = create<BearState>()((set) => ({
    blackBears: 10,
    polarBear: 5,
    pandaBear: 1,
    increaseBlackBears: (by: number) => set((state) => ({ blackBears: state.blackBears + by })),
}))