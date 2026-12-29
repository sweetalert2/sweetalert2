import { RESTORE_FOCUS_TIMEOUT } from './constants.js'
import { getPopup } from './utils/dom/getters.js'

/** @type {GlobalState} */
const globalState = {}

export default globalState

const focusPreviousActiveElement = () => {
  if (globalState.previousActiveElement instanceof HTMLElement) {
    globalState.previousActiveElement.focus()
    globalState.previousActiveElement = null
  } else if (document.body) {
    document.body.focus()
  }
}

/**
 * Restore previous active (focused) element
 *
 * @param {boolean} returnFocus
 * @returns {Promise<void>}
 */
export const restoreActiveElement = (returnFocus) => {
  return new Promise((resolve) => {
    if (!returnFocus) {
      return resolve()
    }
    const x = window.scrollX
    const y = window.scrollY

    globalState.replacedByToast = false
    globalState.restoreFocusTimeout = setTimeout(() => {
      if (globalState.replacedByToast) {
        // a toast was opened in the meantime: don't steal the focus if it was already moved,
        // and don't call didClose of the modal, which is already destroyed
        if (document.activeElement === document.body) {
          focusPreviousActiveElement()
        }
        const popup = getPopup()
        if (popup) {
          // the toast can take the focus and be followed by another modal
          const { activeElement } = document
          globalState.focusedBeforeToast = popup.contains(activeElement)
            ? globalState.previousActiveElement
            : activeElement
        }
        globalState.previousActiveElement = null
        return
      }
      focusPreviousActiveElement()
      resolve()
    }, RESTORE_FOCUS_TIMEOUT) // issues/900

    window.scrollTo(x, y)
  })
}
