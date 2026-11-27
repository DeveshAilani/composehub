interface DrawerOverlayProps {
  open: boolean
  onClose: () => void
  'aria-label'?: string
}

export function DrawerOverlay({
  open,
  onClose,
  'aria-label': ariaLabel = 'Close overlay',
}: DrawerOverlayProps) {
  return (
    <div
      className={`drawer-overlay ${open ? 'open' : ''}`}
      onClick={onClose}
      aria-hidden="true"
      aria-label={ariaLabel}
    />
  )
}
