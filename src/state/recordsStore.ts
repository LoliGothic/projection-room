import { create } from 'zustand'
import type { Stats } from '../core/progress'
import { loadRecords, recordEnding, saveRecords, type Records } from '../core/records'

interface RecordsStore {
  records: Records
  finishRun: (endingId: string, stats: Stats, escaped: boolean) => void
  reset: () => void
}

export const useRecords = create<RecordsStore>((set, get) => ({
  records: loadRecords(),

  finishRun: (endingId, stats, escaped) => {
    const records = recordEnding(get().records, endingId, stats, escaped)
    // 保存に失敗しても（プライベートブラウズなど）メモリ上には残るので遊べる
    saveRecords(records)
    set({ records })
  },

  reset: () => {
    const records = loadRecords()
    set({ records })
  },
}))
