import { Image } from '@tiptap/extension-image'
import { ReactNodeViewRenderer, NodeViewWrapper } from '@tiptap/react'
import type { NodeViewProps } from '@tiptap/react'
import { useRef, useCallback } from 'react'

type Align = 'left' | 'center' | 'right'

const ALIGN_ICONS: Record<Align, JSX.Element> = {
  left: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <rect x="1" y="2" width="12" height="1.5" rx="0.75"/>
      <rect x="1" y="5.5" width="8" height="1.5" rx="0.75"/>
      <rect x="1" y="9" width="10" height="1.5" rx="0.75"/>
    </svg>
  ),
  center: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <rect x="1" y="2" width="12" height="1.5" rx="0.75"/>
      <rect x="3" y="5.5" width="8" height="1.5" rx="0.75"/>
      <rect x="2" y="9" width="10" height="1.5" rx="0.75"/>
    </svg>
  ),
  right: (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <rect x="1" y="2" width="12" height="1.5" rx="0.75"/>
      <rect x="5" y="5.5" width="8" height="1.5" rx="0.75"/>
      <rect x="3" y="9" width="10" height="1.5" rx="0.75"/>
    </svg>
  ),
}

function ImageToolbar({ align, onAlign, dark }: { align: Align; onAlign: (a: Align) => void; dark: boolean }): JSX.Element {
  return (
    <div
      style={{
        position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 2, padding: '4px 6px',
        backgroundColor: dark ? '#1e1e30' : '#ffffff',
        border: `1px solid ${dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}`,
        borderRadius: 8, boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
        zIndex: 50, whiteSpace: 'nowrap',
      }}
    >
      {(['left', 'center', 'right'] as Align[]).map((a) => (
        <button
          key={a}
          onMouseDown={(e) => { e.preventDefault(); onAlign(a) }}
          title={a === 'left' ? '왼쪽 정렬' : a === 'center' ? '가운데 정렬' : '오른쪽 정렬'}
          style={{
            width: 28, height: 28, borderRadius: 6, border: 'none',
            backgroundColor: align === a
              ? dark ? 'rgba(99,102,241,0.3)' : 'rgba(99,102,241,0.12)'
              : 'transparent',
            color: align === a ? '#6366f1' : dark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          {ALIGN_ICONS[a]}
        </button>
      ))}
      <div style={{ width: 1, margin: '4px 2px', backgroundColor: dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)' }} />
      <button
        onMouseDown={(e) => { e.preventDefault(); onAlign('center') }}
        title="더블클릭으로 전체화면 미리보기"
        style={{
          height: 28, padding: '0 8px', borderRadius: 6, border: 'none',
          backgroundColor: 'transparent',
          color: dark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.35)',
          cursor: 'default', fontSize: 10, whiteSpace: 'nowrap',
        }}
      >더블클릭 = 전체화면</button>
    </div>
  )
}

function ImageNodeView({ node, updateAttributes, selected, extension }: NodeViewProps): JSX.Element {
  const { src, width, align } = node.attrs as { src: string; width: string | null; align: Align }
  const dark = (extension.options as { dark?: boolean }).dark ?? false
  const imgRef = useRef<HTMLImageElement>(null)
  const startXRef = useRef(0)
  const startWRef = useRef(0)

  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    startXRef.current = e.clientX
    startWRef.current = imgRef.current?.offsetWidth ?? 300

    const onMove = (ev: MouseEvent): void => {
      const newW = Math.max(80, startWRef.current + (ev.clientX - startXRef.current))
      if (imgRef.current) imgRef.current.style.width = `${newW}px`
    }
    const onUp = (ev: MouseEvent): void => {
      const newW = Math.max(80, startWRef.current + (ev.clientX - startXRef.current))
      updateAttributes({ width: `${newW}px` })
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
    }
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
  }, [updateAttributes])

  const justifyMap: Record<Align, string> = { left: 'flex-start', center: 'center', right: 'flex-end' }

  return (
    <NodeViewWrapper>
      <div
        contentEditable={false}
        style={{ display: 'flex', justifyContent: justifyMap[align ?? 'center'], position: 'relative', userSelect: 'none', margin: '4px 0' }}
      >
        {selected && (
          <ImageToolbar align={align ?? 'center'} onAlign={(a) => updateAttributes({ align: a })} dark={dark} />
        )}
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <img
            ref={imgRef}
            src={src}
            style={{
              width: width ?? 'auto',
              maxWidth: '100%',
              display: 'block',
              borderRadius: 4,
              outline: selected ? '2px solid #6366f1' : '2px solid transparent',
              outlineOffset: 2,
              cursor: 'default',
              transition: 'outline 0.1s',
            }}
            onDoubleClick={() => window.api.image.openPreview(src)}
            draggable={false}
          />
          {selected && (
            <div
              onMouseDown={handleResizeStart}
              style={{
                position: 'absolute', right: -6, top: '50%', transform: 'translateY(-50%)',
                width: 12, height: 40, backgroundColor: '#6366f1',
                borderRadius: 6, cursor: 'ew-resize', zIndex: 10,
                boxShadow: '0 2px 8px rgba(99,102,241,0.4)',
              }}
            />
          )}
        </div>
      </div>
    </NodeViewWrapper>
  )
}

export const CustomImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      width: { default: null },
      align: { default: 'center' },
    }
  },
  addNodeView() {
    return ReactNodeViewRenderer(ImageNodeView)
  },
}).configure({ inline: false, allowBase64: true })
