import { create } from 'zustand'
import type { Template, CreateTemplatePayload } from '../../../shared/types'

interface TemplateState {
  templates: Template[]
  load: () => Promise<void>
  create: (payload: CreateTemplatePayload) => Promise<Template>
  remove: (id: string) => Promise<void>
}

export const useTemplateStore = create<TemplateState>((set) => ({
  templates: [],
  load: async () => {
    const templates = await window.api.template.getAll()
    set({ templates })
  },
  create: async (payload) => {
    const t = await window.api.template.create(payload)
    set((state) => ({ templates: [...state.templates, t] }))
    return t
  },
  remove: async (id) => {
    await window.api.template.delete(id)
    set((state) => ({ templates: state.templates.filter((t) => t.id !== id) }))
  },
}))
