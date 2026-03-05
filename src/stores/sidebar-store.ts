import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SidebarState {
  isCollapsed: boolean
  openKeys: string[]
  toggleCollapsed: () => void
  setOpenKeys: (keys: string[]) => void
  toggleOpenKey: (key: string) => void
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set, get) => ({
      isCollapsed: false,
      openKeys: [],
      toggleCollapsed: () => set(state => ({ isCollapsed: !state.isCollapsed })),
      setOpenKeys: (keys: string[]) => set({ openKeys: keys }),
      toggleOpenKey: (key: string) => {
        const openKeys = get().openKeys
        if (openKeys.includes(key)) {
          set({ openKeys: openKeys.filter(k => k !== key) })
        } else {
          set({ openKeys: [...openKeys, key] })
        }
      },
    }),
    {
      name: 'sidebar-storage',
    }
  )
)
