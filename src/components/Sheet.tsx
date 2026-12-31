'use client'

import { useEffect, useRef, useState } from 'react'
import { useUiLang } from './UiLanguageProvider'
import { CloseIcon } from './Icons'

/** A panel over the page: slides up from the bottom on phones (drag its top down to close), from the right on desktop. */
export default function Sheet({ id, title, description, trigger, children }: {
  id: string
  title: string
  description?: string
  trigger: (open: boolean, show: () => void) => React.ReactNode
  children: (close: () => void) => React.ReactNode
}) {
  const { t } = useUiLang()
  const dialog = useRef<HTMLDialogElement>(null)
  const dragStart = useRef<number | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [open])

  // The browser returns focus to the trigger when a modal dialog closes.
  function close() { dialog.current?.close() }

  function drag(event: React.PointerEvent) {
    if (dragStart.current === null || !dialog.current) return
    dialog.current.style.translate = `0 ${Math.max(0, event.clientY - dragStart.current)}px`
  }
  function endDrag(event: React.PointerEvent) {
    if (dragStart.current === null || !dialog.current) return
    const distance = event.clientY - dragStart.current
    dragStart.current = null
    dialog.current.style.translate = ''
    if (event.type === 'pointerup' && distance > 90) close()
  }

  return <>
    {trigger(open, () => { dialog.current?.showModal(); setOpen(true) })}
    <dialog ref={dialog} id={id} className="sheet" aria-labelledby={`${id}-title`} onClose={() => setOpen(false)}
      onClick={event => {
        if (event.target !== event.currentTarget) return
        const rect = event.currentTarget.getBoundingClientRect()
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close()
      }}>
      <div className="sheet-heading"
        onPointerDown={event => {
          if ((event.target as Element).closest('button') || !window.matchMedia('(max-width: 1023px)').matches) return
          dragStart.current = event.clientY
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={drag} onPointerUp={endDrag} onPointerCancel={endDrag}>
        <div><h2 id={`${id}-title`}>{title}</h2>{description && <p>{description}</p>}</div>
        <button type="button" autoFocus className="icon-btn" aria-label={t.common.close} onClick={close}><CloseIcon /></button>
      </div>
      <div className="sheet-content">{children(close)}</div>
    </dialog>
  </>
}
