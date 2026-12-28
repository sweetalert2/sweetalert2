import { swalClasses } from '../classes.js'
import { addClass, hide, isVisible, show } from './domUtils.js'
import { getActions, getConfirmButton, getIcon, getLoader, isToast } from './getters.js'

/**
 * Show the loader instead of a button, or instead of the icon in toasts
 *
 * @param {HTMLElement} popup
 * @param {HTMLElement | null} [buttonToReplace]
 */
export const showLoader = (popup, buttonToReplace) => {
  if (isToast()) {
    hide(getIcon())
  } else {
    replaceButton(popup, buttonToReplace)
  }
  show(getLoader())
}

/**
 * @param {HTMLElement} popup
 * @param {HTMLElement | null} [buttonToReplace]
 */
const replaceButton = (popup, buttonToReplace) => {
  const actions = getActions()
  const loader = getLoader()
  if (!actions || !loader) {
    return
  }

  if (!buttonToReplace && isVisible(getConfirmButton())) {
    buttonToReplace = getConfirmButton()
  }

  show(actions)
  if (buttonToReplace) {
    hide(buttonToReplace)
    loader.setAttribute('data-button-to-replace', buttonToReplace.className)
    actions.insertBefore(loader, buttonToReplace)
  }
  addClass([popup, actions], swalClasses.loading)
}

/**
 * @returns {HTMLElement | null}
 */
export const getReplacedButton = () => {
  const className = getLoader()?.getAttribute('data-button-to-replace')
  return className ? /** @type {HTMLElement} */ (getActions()?.getElementsByClassName(className)[0]) || null : null
}
