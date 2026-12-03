export type NoteColor = 'yellow' | 'blue' | 'green' | 'pink' | 'purple' | 'white'
export type ThemeMode = 'dark' | 'light'
export type ThemeColor = 'navy' | 'midnight' | 'ocean' | 'forest' | 'rose' | 'slate'
export type StartBehavior = 'tray' | 'main'
export type SortBy = 'updatedAt' | 'createdAt' | 'color' | 'manual'

export interface NotePosition {
  x: number
  y: number
}

export interface NoteSize {
  width: number
  height: number
}

export interface Note {
  id: string
  content: string
  title: string
  preview: string
  color: NoteColor
  opacity: number
  position: NotePosition
  size: NoteSize
  isPinned: boolean
  fontSize: number
  folderId: string | null
  icon: string | null
  sortOrder: number
  createdAt: string
  updatedAt: string
}

export interface Folder {
  id: string
  name: string
  sortOrder: number
  parentId: string | null
  createdAt: string
}

export interface Tag {
  id: string
  name: string
  color: string
  createdAt: string
}

export interface KeyShortcut {
  key: string
  meta: boolean
  ctrl: boolean
  shift: boolean
  alt: boolean
}

export interface ShortcutSettings {
  newNote: KeyShortcut
  searchFocus: KeyShortcut
  openSettings: KeyShortcut
  toggleSidebar: KeyShortcut
  deleteNote: KeyShortcut
  duplicateNote: KeyShortcut
  openWindow: KeyShortcut
  prevNote: KeyShortcut
  nextNote: KeyShortcut
  toggleTheme: KeyShortcut
}

export interface AppSettings {
  themeMode: ThemeMode
  themeColor: ThemeColor
  startBehavior: StartBehavior
  spellCheck: boolean
  editorFontSize: number
  editorTextColor: string
  shortcuts: ShortcutSettings
}

export interface CreateNotePayload {
  color?: NoteColor
  position?: NotePosition
  folderId?: string | null
}

export interface UpdateNotePayload {
  content?: string
  color?: NoteColor
  opacity?: number
  position?: NotePosition
  size?: NoteSize
  isPinned?: boolean
  fontSize?: number
  folderId?: string | null
  icon?: string | null
  sortOrder?: number
}

export interface CreateFolderPayload {
  name: string
}

export interface UpdateFolderPayload {
  name?: string
  sortOrder?: number
  parentId?: string | null
}

export interface CreateTagPayload {
  name: string
  color: string
}

export interface UpdateTagPayload {
  name?: string
  color?: string
}

export interface CustomEmoji {
  id: string
  name: string
  path: string      // absolute filesystem path
  createdAt: string
}

export interface AddCustomEmojiPayload {
  name: string
  filePath: string  // source file path (from renderer file input)
}

export interface Template {
  id: string
  name: string
  content: string
  createdAt: string
}

export interface CreateTemplatePayload {
  name: string
  content: string
}

// IPC channel names — single source of truth
export const IPC = {
  NOTE_GET_ALL:          'note:getAll',
  NOTE_CREATE:           'note:create',
  NOTE_UPDATE:           'note:update',
  NOTE_DELETE:           'note:delete',
  NOTE_OPEN_WINDOW:      'note:openWindow',
  NOTE_CLOSE_WINDOW:     'note:closeWindow',
  NOTE_DUPLICATE:        'note:duplicate',
  NOTE_GET_OPEN_WINDOWS: 'note:getOpenWindows',
  NOTE_TOGGLE_WINDOW:    'note:toggleWindow',
  NOTE_EXPORT_TXT:       'note:exportTxt',
  NOTE_EXPORT_ALL:       'note:exportAll',
  NOTE_EXPORT_MD:        'note:exportMd',
  NOTE_IMPORT_MD:        'note:importMd',
  NOTE_REORDER:          'note:reorder',
  NOTE_GET_TAGS:         'note:getTags',
  NOTE_SET_TAG:          'note:setTag',
  NOTE_REMOVE_TAG:       'note:removeTag',
  FOLDER_GET_ALL:        'folder:getAll',
  FOLDER_CREATE:         'folder:create',
  FOLDER_UPDATE:         'folder:update',
  FOLDER_DELETE:         'folder:delete',
  FOLDER_DUPLICATE:      'folder:duplicate',
  TAG_GET_ALL:           'tag:getAll',
  TAG_CREATE:            'tag:create',
  TAG_UPDATE:            'tag:update',
  TAG_DELETE:            'tag:delete',
  WINDOW_SET_PIN:        'window:setPin',
  WINDOW_MINIMIZE:       'window:minimize',
  APP_QUIT:              'app:quit',
  APP_SHOW_MAIN:         'app:showMain',
  SETTINGS_GET:          'settings:get',
  SETTINGS_UPDATE:       'settings:update',
  SETTINGS_UPDATED:      'settings:updated',
  THEME_CHANGED:         'theme:changed',
  CUSTOM_EMOJI_GET_ALL:  'customEmoji:getAll',
  CUSTOM_EMOJI_ADD:      'customEmoji:add',
  CUSTOM_EMOJI_DELETE:   'customEmoji:delete',
  NOTE_GET_CONTENT:      'note:getContent',
  IMAGE_ADD:             'image:add',
  IMAGE_DELETE:          'image:delete',
  IMAGE_OPEN_DIALOG:     'image:openDialog',
  IMAGE_OPEN_PREVIEW:    'image:openPreview',
  IMAGE_GET_PREVIEW_SRC: 'image:getPreviewSrc',
  TEMPLATE_GET_ALL:      'template:getAll',
  TEMPLATE_CREATE:       'template:create',
  TEMPLATE_DELETE:       'template:delete',
} as const
