import { contextBridge, ipcRenderer } from 'electron'
import { IPC } from '../shared/types'
import type {
  CreateNotePayload, UpdateNotePayload, Note, AppSettings,
  Folder, CreateFolderPayload, UpdateFolderPayload,
  Tag, CreateTagPayload, UpdateTagPayload,
  CustomEmoji, AddCustomEmojiPayload,
  Template, CreateTemplatePayload,
} from '../shared/types'

const api = {
  note: {
    getAll: (): Promise<Note[]> => ipcRenderer.invoke(IPC.NOTE_GET_ALL),
    getContent: (id: string): Promise<string | null> => ipcRenderer.invoke(IPC.NOTE_GET_CONTENT, id),
    create: (payload?: CreateNotePayload): Promise<Note> => ipcRenderer.invoke(IPC.NOTE_CREATE, payload),
    update: (id: string, payload: UpdateNotePayload): Promise<Note | null> => ipcRenderer.invoke(IPC.NOTE_UPDATE, id, payload),
    delete: (id: string): Promise<boolean> => ipcRenderer.invoke(IPC.NOTE_DELETE, id),
    openWindow: (noteId: string): Promise<void> => ipcRenderer.invoke(IPC.NOTE_OPEN_WINDOW, noteId),
    closeWindow: (noteId: string): Promise<void> => ipcRenderer.invoke(IPC.NOTE_CLOSE_WINDOW, noteId),
    exportTxt: (noteId: string): Promise<{ success: boolean; filePath?: string; error?: string }> =>
      ipcRenderer.invoke(IPC.NOTE_EXPORT_TXT, noteId),
    exportAll: (): Promise<{ success: boolean; count?: number }> =>
      ipcRenderer.invoke(IPC.NOTE_EXPORT_ALL),
    exportMd: (noteId: string): Promise<{ success: boolean; filePath?: string; error?: string }> =>
      ipcRenderer.invoke(IPC.NOTE_EXPORT_MD, noteId),
    importMd: (): Promise<{ success: boolean; count?: number }> =>
      ipcRenderer.invoke(IPC.NOTE_IMPORT_MD),
    duplicate: (noteId: string): Promise<Note | null> => ipcRenderer.invoke(IPC.NOTE_DUPLICATE, noteId),
    reorder: (updates: { id: string; sortOrder: number }[]): Promise<void> => ipcRenderer.invoke(IPC.NOTE_REORDER, updates),
    getOpenWindows: (): Promise<string[]> => ipcRenderer.invoke(IPC.NOTE_GET_OPEN_WINDOWS),
    toggleWindow: (noteId: string): Promise<boolean> => ipcRenderer.invoke(IPC.NOTE_TOGGLE_WINDOW, noteId),
    onCreated: (cb: (note: Note) => void) => {
      ipcRenderer.on('note:created', (_e, note) => cb(note))
      return () => ipcRenderer.removeAllListeners('note:created')
    },
    onDeleted: (cb: (id: string) => void) => {
      ipcRenderer.on('note:deleted', (_e, id) => cb(id))
      return () => ipcRenderer.removeAllListeners('note:deleted')
    },
    onWindowOpened: (cb: (noteId: string) => void) => {
      ipcRenderer.on('note:windowOpened', (_e, id) => cb(id))
      return () => ipcRenderer.removeAllListeners('note:windowOpened')
    },
    onWindowClosed: (cb: (noteId: string) => void) => {
      ipcRenderer.on('note:windowClosed', (_e, id) => cb(id))
      return () => ipcRenderer.removeAllListeners('note:windowClosed')
    },
    onUpdated: (cb: (note: Note) => void) => {
      ipcRenderer.on('note:updated', (_e, note) => cb(note))
      return () => ipcRenderer.removeAllListeners('note:updated')
    },
  },
  window: {
    setPin: (noteId: string, pinned: boolean): Promise<Note | null> => ipcRenderer.invoke(IPC.WINDOW_SET_PIN, noteId, pinned),
    minimize: (noteId: string): Promise<void> => ipcRenderer.invoke(IPC.WINDOW_MINIMIZE, noteId),
  },
  app: {
    showMain: (): Promise<void> => ipcRenderer.invoke(IPC.APP_SHOW_MAIN),
  },
  settings: {
    get: (): Promise<AppSettings> => ipcRenderer.invoke(IPC.SETTINGS_GET),
    update: (partial: Partial<AppSettings>): Promise<AppSettings> => ipcRenderer.invoke(IPC.SETTINGS_UPDATE, partial),
    onUpdated: (cb: (settings: AppSettings) => void) => {
      ipcRenderer.on(IPC.SETTINGS_UPDATED, (_e, settings) => cb(settings))
      return () => ipcRenderer.removeAllListeners(IPC.SETTINGS_UPDATED)
    },
  },
  folder: {
    getAll: (): Promise<Folder[]> => ipcRenderer.invoke(IPC.FOLDER_GET_ALL),
    create: (payload: CreateFolderPayload): Promise<Folder> => ipcRenderer.invoke(IPC.FOLDER_CREATE, payload),
    update: (id: string, payload: UpdateFolderPayload): Promise<Folder | null> => ipcRenderer.invoke(IPC.FOLDER_UPDATE, id, payload),
    delete: (id: string): Promise<boolean> => ipcRenderer.invoke(IPC.FOLDER_DELETE, id),
    duplicate: (id: string): Promise<Folder | null> => ipcRenderer.invoke(IPC.FOLDER_DUPLICATE, id),
  },
  tag: {
    getAll: (): Promise<Tag[]> => ipcRenderer.invoke(IPC.TAG_GET_ALL),
    create: (payload: CreateTagPayload): Promise<Tag> => ipcRenderer.invoke(IPC.TAG_CREATE, payload),
    update: (id: string, payload: UpdateTagPayload): Promise<Tag | null> => ipcRenderer.invoke(IPC.TAG_UPDATE, id, payload),
    delete: (id: string): Promise<boolean> => ipcRenderer.invoke(IPC.TAG_DELETE, id),
    getForNote: (noteId: string): Promise<string[]> => ipcRenderer.invoke(IPC.NOTE_GET_TAGS, noteId),
    setForNote: (noteId: string, tagId: string): Promise<void> => ipcRenderer.invoke(IPC.NOTE_SET_TAG, noteId, tagId),
    removeFromNote: (noteId: string, tagId: string): Promise<void> => ipcRenderer.invoke(IPC.NOTE_REMOVE_TAG, noteId, tagId),
  },
  customEmoji: {
    getAll: (): Promise<CustomEmoji[]> => ipcRenderer.invoke(IPC.CUSTOM_EMOJI_GET_ALL),
    add: (payload: AddCustomEmojiPayload): Promise<CustomEmoji> => ipcRenderer.invoke(IPC.CUSTOM_EMOJI_ADD, payload),
    delete: (id: string): Promise<boolean> => ipcRenderer.invoke(IPC.CUSTOM_EMOJI_DELETE, id),
  },
  image: {
    add: (filePath: string): Promise<string> => ipcRenderer.invoke(IPC.IMAGE_ADD, filePath),
    delete: (absolutePath: string): Promise<void> => ipcRenderer.invoke(IPC.IMAGE_DELETE, absolutePath),
    openDialog: (): Promise<string | null> => ipcRenderer.invoke(IPC.IMAGE_OPEN_DIALOG),
    openPreview: (src: string): Promise<void> => ipcRenderer.invoke(IPC.IMAGE_OPEN_PREVIEW, src),
    getPreviewSrc: (): Promise<string> => ipcRenderer.invoke(IPC.IMAGE_GET_PREVIEW_SRC),
  },
  template: {
    getAll: (): Promise<Template[]> => ipcRenderer.invoke(IPC.TEMPLATE_GET_ALL),
    create: (payload: CreateTemplatePayload): Promise<Template> => ipcRenderer.invoke(IPC.TEMPLATE_CREATE, payload),
    delete: (id: string): Promise<boolean> => ipcRenderer.invoke(IPC.TEMPLATE_DELETE, id),
  },
}

contextBridge.exposeInMainWorld('api', api)
contextBridge.exposeInMainWorld('platform', process.platform)

declare global {
  interface Window {
    api: typeof api
    platform: string
  }
}
