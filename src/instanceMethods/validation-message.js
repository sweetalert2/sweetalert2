import privateProps from '../privateProps.js'
import { swalClasses } from '../utils/classes.js'
import * as dom from '../utils/dom/index.js'

/**
 * Show block with validation message
 *
 * @param {string} error
 * @this {SweetAlert}
 */
export function showValidationMessage(error) {
  const domCache = privateProps.domCache.get(this)
  const params = privateProps.innerParams.get(this)
  dom.setInnerHtml(domCache.validationMessage, error)
  domCache.validationMessage.className = swalClasses['validation-message']
  if (params.customClass && params.customClass.validationMessage) {
    dom.addClass(domCache.validationMessage, params.customClass.validationMessage)
  }
  dom.show(domCache.validationMessage)

  const input = this.getInput()
  if (input) {
    input.setAttribute('aria-invalid', 'true')
    input.setAttribute('aria-describedby', swalClasses['validation-message'])
    dom.focusInput(input)
    dom.addClass(input, swalClasses.inputerror)
  }
}

/**
 * Hide block with validation message
 *
 * @this {SweetAlert}
 */
export function resetValidationMessage() {
  const domCache = privateProps.domCache.get(this)
  if (domCache.validationMessage) {
    dom.hide(domCache.validationMessage)
  }

  // another radio can be checked since the validation message was shown
  /** @type {HTMLElement | null} */
  const invalidRadio = domCache.popup.querySelector(`.${swalClasses.radio} .${swalClasses.inputerror}`)
  const input = invalidRadio || this.getInput()
  if (input) {
    input.removeAttribute('aria-invalid')
    const { inputAttributes } = privateProps.innerParams.get(this)
    if (inputAttributes && 'aria-describedby' in inputAttributes) {
      input.setAttribute('aria-describedby', inputAttributes['aria-describedby'])
    } else {
      input.removeAttribute('aria-describedby')
    }
    dom.removeClass(input, swalClasses.inputerror)
  }
}
