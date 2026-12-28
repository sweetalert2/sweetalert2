import Swal from '../sweetalert2.js'
import * as dom from '../utils/dom/index.js'
import { showLoader } from '../utils/dom/loader.js'

/**
 * Shows loader (spinner), this is useful with AJAX requests.
 * By default the loader be shown instead of the "Confirm" button.
 *
 * @param {HTMLButtonElement | null} [buttonToReplace]
 */
const showLoading = (buttonToReplace) => {
  let popup = dom.getPopup()
  if (!popup) {
    new Swal()
  }
  popup = dom.getPopup()
  if (!popup) {
    return
  }
  showLoader(popup, buttonToReplace)

  popup.setAttribute('data-loading', 'true')
  popup.setAttribute('aria-busy', 'true')
  popup.focus()
}

export { showLoading, showLoading as enableLoading }
