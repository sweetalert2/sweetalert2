/// <reference types="cypress" />

import jQuery from 'jquery'
import Swal from '../../src/sweetalert2'
import { SHOW_CLASS_TIMEOUT } from '../../src/utils/openPopup'
import {
  $,
  SwalWithoutAnimation,
  TIMEOUT,
  dispatchCustomEvent,
  dispatchMouseEvent,
  dispatchTouchEvent,
  ensureClosed,
  isHidden,
  triggerKeydownEvent,
} from '../utils'
import { isVisible } from '../../src/utils/dom'
import { makePopupScrollable } from '../../src/utils/iosFix'
import { defaultParams, updatableParams } from '../../src/utils/params'
import defaultInputValidators from '../../src/utils/defaultInputValidators'
import privateMethods from '../../src/privateMethods'
import globalState from '../../src/globalState'
import privateProps from '../../src/privateProps'
import { measureScrollbar } from '../../src/utils/scrollbar'
import { iconTypes, swalClasses } from '../../src/utils/classes'
import { RESTORE_FOCUS_TIMEOUT } from '../../src/constants'

describe('Accessibility', () => {
  it('should restore focus', (done) => {
    const button = document.createElement('button')
    button.innerText = 'I am focused'
    document.body.appendChild(button)
    button.focus()

    SwalWithoutAnimation.fire('swal 1')
    SwalWithoutAnimation.fire('swal 2')
    Swal.clickConfirm()

    setTimeout(() => {
      expect(document.activeElement).to.equal(button)
      document.body.removeChild(button)
      done()
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should restore focus when a toast is opened right after the modal', (done) => {
    const button = document.createElement('button')
    button.innerText = 'I am focused'
    document.body.appendChild(button)
    button.focus()

    SwalWithoutAnimation.fire('modal')
    Swal.clickConfirm()
    SwalWithoutAnimation.fire({ title: 'toast', toast: true })

    setTimeout(() => {
      expect(document.activeElement).to.equal(button)
      document.body.removeChild(button)
      done()
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should not steal focus from the input of a toast opened right after the modal', (done) => {
    const button = document.createElement('button')
    button.innerText = 'I am focused'
    document.body.appendChild(button)
    button.focus()

    SwalWithoutAnimation.fire('modal')
    Swal.clickConfirm()
    SwalWithoutAnimation.fire({ input: 'text', toast: true })

    setTimeout(() => {
      expect(document.activeElement).to.equal(Swal.getInput())
      document.body.removeChild(button)
      done()
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should not steal focus when a toast opened right after the modal is already closed', (done) => {
    const button = document.createElement('button')
    const input = document.createElement('input')
    document.body.append(button, input)
    button.focus()

    SwalWithoutAnimation.fire('modal')
    Swal.clickConfirm()
    SwalWithoutAnimation.fire({ title: 'toast', toast: true })
    Swal.close()
    input.focus()

    setTimeout(() => {
      expect(document.activeElement).to.equal(input)

      // the next modal should return the focus to the input, too
      SwalWithoutAnimation.fire('modal')
      Swal.clickConfirm()
      setTimeout(() => {
        expect(document.activeElement).to.equal(input)
        button.remove()
        input.remove()
        done()
      }, RESTORE_FOCUS_TIMEOUT)
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should restore focus after a modal, a toast with an input and another modal', (done) => {
    const button = document.createElement('button')
    document.body.appendChild(button)
    button.focus()

    SwalWithoutAnimation.fire('modal')
    Swal.clickConfirm()
    SwalWithoutAnimation.fire({ input: 'text', toast: true })

    setTimeout(() => {
      expect(document.activeElement).to.equal(Swal.getInput())
      Swal.clickConfirm()
      SwalWithoutAnimation.fire('another modal')
      Swal.clickConfirm()
      setTimeout(() => {
        expect(document.activeElement).to.equal(button)
        button.remove()
        done()
      }, RESTORE_FOCUS_TIMEOUT)
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should restore focus after a modal, a toast with a focused button and another modal', (done) => {
    const button = document.createElement('button')
    document.body.appendChild(button)
    button.focus()

    SwalWithoutAnimation.fire('modal')
    Swal.clickConfirm()
    SwalWithoutAnimation.fire({ title: 'toast', confirmButtonText: 'Undo', toast: true })

    setTimeout(() => {
      expect(document.activeElement).to.equal(button)
      Swal.getConfirmButton().focus()
      Swal.clickConfirm()
      SwalWithoutAnimation.fire('another modal')
      Swal.clickConfirm()
      setTimeout(() => {
        expect(document.activeElement).to.equal(button)
        button.remove()
        done()
      }, RESTORE_FOCUS_TIMEOUT)
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should restore focus after a modal, two toasts and another modal', (done) => {
    const button = document.createElement('button')
    document.body.appendChild(button)
    button.focus()

    SwalWithoutAnimation.fire('modal')
    Swal.clickConfirm()
    SwalWithoutAnimation.fire({ title: 'toast', toast: true })

    setTimeout(() => {
      Swal.close()
      SwalWithoutAnimation.fire({ input: 'text', toast: true })
      setTimeout(() => {
        Swal.getInput().focus()
        Swal.clickConfirm()
        SwalWithoutAnimation.fire('another modal')
        Swal.clickConfirm()
        setTimeout(() => {
          expect(document.activeElement).to.equal(button)
          button.remove()
          done()
        }, RESTORE_FOCUS_TIMEOUT)
      }, RESTORE_FOCUS_TIMEOUT + TIMEOUT)
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should restore focus to the element focused right after the toast is opened', (done) => {
    const button = document.createElement('button')
    const input = document.createElement('input')
    document.body.append(button, input)
    button.focus()

    SwalWithoutAnimation.fire('modal')
    Swal.clickConfirm()
    SwalWithoutAnimation.fire({ title: 'toast', confirmButtonText: 'Undo', toast: true })
    input.focus()

    setTimeout(() => {
      Swal.getConfirmButton().focus()
      Swal.clickConfirm()
      SwalWithoutAnimation.fire('another modal')
      Swal.clickConfirm()
      setTimeout(() => {
        expect(document.activeElement).to.equal(input)
        button.remove()
        input.remove()
        done()
      }, RESTORE_FOCUS_TIMEOUT)
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should restore focus to the element focused after the toast, not to the one focused before it', (done) => {
    const button = document.createElement('button')
    const anotherButton = document.createElement('button')
    document.body.append(button, anotherButton)
    button.focus()

    SwalWithoutAnimation.fire('modal')
    Swal.clickConfirm()
    SwalWithoutAnimation.fire({ input: 'text', toast: true })

    setTimeout(() => {
      Swal.close()
      anotherButton.focus()
      SwalWithoutAnimation.fire('another modal')
      Swal.clickConfirm()
      setTimeout(() => {
        expect(document.activeElement).to.equal(anotherButton)
        button.remove()
        anotherButton.remove()
        done()
      }, RESTORE_FOCUS_TIMEOUT)
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should not restore focus to the element focused before the toast long after the toast is closed', (done) => {
    const button = document.createElement('button')
    document.body.appendChild(button)
    button.focus()

    SwalWithoutAnimation.fire('modal')
    Swal.clickConfirm()
    SwalWithoutAnimation.fire({ title: 'toast', toast: true })

    setTimeout(() => {
      expect(document.activeElement).to.equal(button)
      button.blur()
      Swal.close()
      setTimeout(() => {
        SwalWithoutAnimation.fire('unrelated modal')
        Swal.clickConfirm()
        setTimeout(() => {
          expect(document.activeElement).to.equal(document.body)
          button.remove()
          done()
        }, RESTORE_FOCUS_TIMEOUT)
      }, RESTORE_FOCUS_TIMEOUT)
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should restore focus after two modals when an element outside of the first one had the focus', (done) => {
    const button = document.createElement('button')
    const datepicker = document.createElement('button')
    document.body.append(button, datepicker)
    button.focus()

    SwalWithoutAnimation.fire('modal')
    datepicker.focus()
    SwalWithoutAnimation.fire('another modal')
    datepicker.remove()
    Swal.clickConfirm()

    setTimeout(() => {
      expect(document.activeElement).to.equal(button)
      button.remove()
      done()
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should not restore focus when returnFocus set to false', (done) => {
    const button = document.createElement('button')
    button.innerText = 'I am focused'
    document.body.appendChild(button)
    button.focus()

    SwalWithoutAnimation.fire({
      returnFocus: false,
    })
    Swal.clickConfirm()

    setTimeout(() => {
      expect(document.activeElement).to.equal(document.body)
      document.body.removeChild(button)
      done()
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should focus body in there is not previuos active element', (done) => {
    SwalWithoutAnimation.fire('I was called programmatically and will focus body after closing')
    Swal.clickConfirm()

    setTimeout(() => {
      expect(document.activeElement).to.equal(document.body)
      done()
    }, RESTORE_FOCUS_TIMEOUT)
  })

  it('should set aria-hidden="true" to all body children if modal', () => {
    const div = document.createElement('div')
    const divAriaHiddenFalse = document.createElement('div')
    divAriaHiddenFalse.setAttribute('aria-hidden', 'false')
    document.body.appendChild(div)
    document.body.appendChild(divAriaHiddenFalse)

    SwalWithoutAnimation.fire({})
    expect(div.getAttribute('aria-hidden')).to.equal('true')
    expect(divAriaHiddenFalse.getAttribute('aria-hidden')).to.equal('true')

    Swal.close()
    expect(div.hasAttribute('aria-hidden')).to.equal(false)
    expect(divAriaHiddenFalse.getAttribute('aria-hidden')).to.equal('false')
  })

  it('should not set aria-hidden="true" on the custom container (target)', () => {
    const div = document.createElement('div')
    document.body.appendChild(div)

    SwalWithoutAnimation.fire({
      target: div,
    })
    expect(div.hasAttribute('aria-hidden')).to.equal(false)
  })

  it('should not set aria-hidden="true" when `backdrop: false`', () => {
    const div = document.createElement('div')
    document.body.appendChild(div)

    SwalWithoutAnimation.fire({
      backdrop: false,
    })
    expect(div.hasAttribute('aria-hidden')).to.equal(false)
  })

  it('should not set aria-hidden="true" when `toast: true`', (done) => {
    const div = document.createElement('div')
    document.body.appendChild(div)
    const divAriaHiddenTrue = document.createElement('div')
    divAriaHiddenTrue.setAttribute('aria-hidden', 'true')
    document.body.appendChild(divAriaHiddenTrue)
    SwalWithoutAnimation.fire({
      toast: true,
      didClose: () => {
        expect(divAriaHiddenTrue.getAttribute('aria-hidden')).to.equal('true')
        done()
      },
    })
    expect(div.hasAttribute('aria-hidden')).to.equal(false)
    Swal.close()
  })

  it('should unset aria-hidden="true" when two modals are called one after another', (done) => {
    const div = document.createElement('div')
    div.setAttribute('aria-hidden', 'true')
    document.body.appendChild(div)
    Swal.fire({
      didClose: () => {
        Swal.fire({
          didClose: () => {
            expect(div.hasAttribute('aria-hidden')).to.equal(true)
            done()
          },
        })
        Swal.close()
      },
    })
    Swal.close()
  })

  it('should unset aria-hidden="true" when modal is called twice', () => {
    const div = document.createElement('div')
    document.body.appendChild(div)
    SwalWithoutAnimation.fire()
    SwalWithoutAnimation.fire()
    SwalWithoutAnimation.close()
    expect(div.hasAttribute('aria-hidden')).to.equal(false)
  })

  it('should set modal ARIA attributes', () => {
    Swal.fire('Modal dialog')
    expect(Swal.getPopup().getAttribute('role')).to.equal('dialog')
    expect(Swal.getPopup().getAttribute('aria-live')).to.equal('assertive')
    expect(Swal.getPopup().getAttribute('aria-modal')).to.equal('true')
  })

  it('should set toast ARIA attributes', () => {
    Swal.fire({ title: 'Toast', toast: true })
    expect(Swal.getPopup().getAttribute('role')).to.equal('alert')
    expect(Swal.getPopup().getAttribute('aria-live')).to.equal('polite')
    expect(Swal.getPopup().getAttribute('aria-modal')).to.equal(null)
  })
})

describe('should trap focus in modals', () => {
  it('focus trap forward', (done) => {
    Swal.fire({
      input: 'text',
      showDenyButton: true,
      showCancelButton: true,
      showCloseButton: true,
      didOpen: () => {
        expect(document.activeElement).to.equal(Swal.getInput())
        triggerKeydownEvent(document.activeElement, 'Tab')
        expect(document.activeElement).to.equal(Swal.getConfirmButton())
        triggerKeydownEvent(document.activeElement, 'Tab')
        expect(document.activeElement).to.equal(Swal.getDenyButton())
        triggerKeydownEvent(document.activeElement, 'Tab')
        expect(document.activeElement).to.equal(Swal.getCancelButton())
        triggerKeydownEvent(document.activeElement, 'Tab')
        expect(document.activeElement).to.equal(Swal.getCloseButton())
        triggerKeydownEvent(document.activeElement, 'Tab')
        expect(document.activeElement).to.equal(Swal.getInput())
        done()
      },
    })
  })

  it('focus trap backward', (done) => {
    Swal.fire({
      input: 'text',
      showDenyButton: true,
      showCancelButton: true,
      showCloseButton: true,
      didOpen: () => {
        expect(document.activeElement).to.equal(Swal.getInput())
        triggerKeydownEvent(document.activeElement, 'Tab', { shiftKey: true })
        expect(document.activeElement).to.equal(Swal.getCloseButton())
        triggerKeydownEvent(document.activeElement, 'Tab', { shiftKey: true })
        expect(document.activeElement).to.equal(Swal.getCancelButton())
        triggerKeydownEvent(document.activeElement, 'Tab', { shiftKey: true })
        expect(document.activeElement).to.equal(Swal.getDenyButton())
        triggerKeydownEvent(document.activeElement, 'Tab', { shiftKey: true })
        expect(document.activeElement).to.equal(Swal.getConfirmButton())
        triggerKeydownEvent(document.activeElement, 'Tab', { shiftKey: true })
        expect(document.activeElement).to.equal(Swal.getInput())
        Swal.getPopup().focus()
        triggerKeydownEvent(document.activeElement, 'Tab', { shiftKey: true })
        expect(document.activeElement).to.equal(Swal.getCancelButton())
        done()
      },
    })
  })

  it('arrow keys with Confirm, Cancel buttons', (done) => {
    Swal.fire({
      showCancelButton: true,
      didOpen: () => {
        triggerKeydownEvent(document.activeElement, 'ArrowRight')
        expect(document.activeElement).to.equal(Swal.getCancelButton())
        triggerKeydownEvent(document.activeElement, 'ArrowLeft')
        expect(document.activeElement).to.equal(Swal.getConfirmButton())
        done()
      },
    })
  })

  it('arrow keys with Confirm, Cancel, Deny buttons', (done) => {
    Swal.fire({
      showDenyButton: true,
      showCancelButton: true,
      didOpen: () => {
        triggerKeydownEvent(document.activeElement, 'ArrowRight')
        expect(document.activeElement).to.equal(Swal.getDenyButton())
        triggerKeydownEvent(document.activeElement, 'ArrowRight')
        expect(document.activeElement).to.equal(Swal.getCancelButton())
        triggerKeydownEvent(document.activeElement, 'ArrowLeft')
        expect(document.activeElement).to.equal(Swal.getDenyButton())
        triggerKeydownEvent(document.activeElement, 'ArrowLeft')
        expect(document.activeElement).to.equal(Swal.getConfirmButton())
        done()
      },
    })
  })
})

describe('Focus', () => {
  it('default focus', (done) => {
    SwalWithoutAnimation.fire('Modal with the Confirm button only')
    expect(document.activeElement).to.equal(document.querySelector('.swal2-confirm'))
    SwalWithoutAnimation.fire({
      text: 'Modal with two buttons',
      showCancelButton: true,
    })
    expect(document.activeElement).to.equal(document.querySelector('.swal2-confirm'))
    SwalWithoutAnimation.fire({
      text: 'Modal with no focusable elements in it',
      showConfirmButton: false,
    })
    expect(document.activeElement).to.equal(document.querySelector('.swal2-modal'))
    SwalWithoutAnimation.fire({
      text: 'Modal with an input',
      input: 'text',
      didOpen: () => {
        expect(document.activeElement).to.equal(document.querySelector('.swal2-input'))
        done()
      },
    })
  })

  it('focusConfirm', () => {
    Swal.fire({
      showCancelButton: true,
    })
    expect(document.activeElement).to.equal(Swal.getConfirmButton())
    const anchor = document.createElement('a')
    anchor.innerText = 'link'
    anchor.href = ''
    Swal.fire({
      html: anchor,
      showCancelButton: true,
      focusConfirm: false,
    })
    expect(document.activeElement.outerHTML).to.equal(anchor.outerHTML)
  })

  it('focusCancel', () => {
    Swal.fire({
      text: 'Modal with Cancel button focused',
      showCancelButton: true,
      focusCancel: true,
    })
    expect(document.activeElement).to.equal(Swal.getCancelButton())
  })

  it('focusDeny', () => {
    Swal.fire({
      text: 'Modal with Deny button focused',
      showDenyButton: true,
      focusDeny: true,
    })
    expect(document.activeElement).to.equal(Swal.getDenyButton())
  })

  it('[autofocus]', () => {
    Swal.fire({
      html: `
        <a href>link 1</a>
        <a href autofocus style="display: none">link 2</a>
        <a href autofocus>link 3</a>
        <a href autofocus>link 4</a>
      `,
    })
    expect(document.activeElement.innerText).to.equal('link 3')
  })
})

describe('allowOutsideClick', () => {
  it('allowOutsideClick: false', (done) => {
    SwalWithoutAnimation.fire({
      title: 'allowOutsideClick: false',
      allowOutsideClick: false,
    })
    Swal.getContainer().click()
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      done()
    })
  })

  it('allowOutsideClick: () => !swal.isLoading()', (done) => {
    SwalWithoutAnimation.fire({
      title: 'allowOutsideClick: () => !swal.isLoading()',
      allowOutsideClick: () => !Swal.isLoading(),
    }).then((result) => {
      expect(result).to.eql({
        dismiss: Swal.DismissReason.backdrop,
        isConfirmed: false,
        isDenied: false,
        isDismissed: true,
      })
      done()
    })
    Swal.showLoading()
    Swal.getContainer().click()
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      Swal.hideLoading()
      Swal.getContainer().click()
    }, TIMEOUT)
  })

  it('should throw console warning for { backdrop: false, allowOutsideClick: true }', () => {
    const spy = cy.spy(console, 'warn')
    SwalWithoutAnimation.fire({
      title: 'allowOutsideClick is not compatible with modeless popups',
      allowOutsideClick: true,
      backdrop: false,
    })
    expect(
      spy.calledWith('SweetAlert2: "allowOutsideClick" parameter requires `backdrop` parameter to be set to `true`')
    ).to.equal(true)
  })

  it('should not throw console warning for { allowOutsideClick: true }', () => {
    const spy = cy.spy(console, 'warn')
    SwalWithoutAnimation.fire({
      allowOutsideClick: true,
    })
    expect(spy.notCalled).to.equal(true)
  })

  it('should not throw console warning for { backdrop: false }', () => {
    const spy = cy.spy(console, 'warn')
    SwalWithoutAnimation.fire({
      backdrop: false,
    })
    expect(spy.notCalled).to.equal(true)
  })
})

describe('customClass', () => {
  it('customClass as a string', () => {
    Swal.fire({ customClass: 'custom-class' })
    expect(Swal.getPopup().classList.contains('custom-class')).to.equal(true)
  })

  it('customClass as an object', () => {
    Swal.fire({
      icon: 'question',
      input: 'text',
      imageUrl: '/assets/swal2-logo.png',
      timer: 10000,
      timerProgressBar: true,
      customClass: {
        container: 'container-class',
        popup: 'popup-class',
        title: 'title-class',
        closeButton: 'close-button-class',
        icon: 'icon-class',
        image: 'image-class',
        htmlContainer: 'html-container-class',
        input: 'input-class',
        actions: 'actions-class',
        confirmButton: 'confirm-button-class',
        denyButton: 'deny-button-class',
        cancelButton: 'cancel-button-class',
        loader: 'loader-class',
        footer: 'footer-class',
        timerProgressBar: 'timer-progress-bar-class',
      },
    })
    expect(Swal.getContainer().classList.contains('container-class')).to.equal(true)
    expect(Swal.getPopup().classList.contains('popup-class')).to.equal(true)
    expect(Swal.getTitle().classList.contains('title-class')).to.equal(true)
    expect(Swal.getCloseButton().classList.contains('close-button-class')).to.equal(true)
    expect(Swal.getIcon().classList.contains('icon-class')).to.equal(true)
    expect(Swal.getImage().classList.contains('image-class')).to.equal(true)
    expect(Swal.getHtmlContainer().classList.contains('html-container-class')).to.equal(true)
    expect(Swal.getInput().classList.contains('input-class')).to.equal(true)
    expect(Swal.getActions().classList.contains('actions-class')).to.equal(true)
    expect(Swal.getConfirmButton().classList.contains('confirm-button-class')).to.equal(true)
    expect(Swal.getDenyButton().classList.contains('deny-button-class')).to.equal(true)
    expect(Swal.getCancelButton().classList.contains('cancel-button-class')).to.equal(true)
    expect(Swal.getLoader().classList.contains('loader-class')).to.equal(true)
    expect(Swal.getFooter().classList.contains('footer-class')).to.equal(true)
    expect(Swal.getTimerProgressBar().classList.contains('timer-progress-bar-class')).to.equal(true)
  })

  it('only visible input has custom class', () => {
    Swal.fire({
      input: 'checkbox',
      customClass: {
        input: 'input-class',
      },
    })
    expect($('.swal2-checkbox').classList.contains('input-class')).to.equal(true)
    expect(Swal.getInput().classList.contains('input-class')).to.equal(false)
  })

  it('customClass as an object with the only one key', () => {
    Swal.fire({
      title: 'I should have a custom classname',
      customClass: {
        title: 'title-class',
      },
    })
    expect(Swal.getTitle().classList.contains('title-class')).to.equal(true)
  })

  it('should throw console warning about unexpected type of customClass', () => {
    const spy = cy.spy(console, 'warn')
    Swal.fire({
      customClass: {
        title: {},
        popup: 14,
      },
    })
    expect(
      spy.calledWith('SweetAlert2: Invalid type of customClass.title! Expected string or iterable object, got "object"')
    ).to.equal(true)
    expect(
      spy.calledWith('SweetAlert2: Invalid type of customClass.popup! Expected string or iterable object, got "number"')
    ).to.equal(true)
  })
})

describe('draggable', () => {
  it('should drag popup with mouse events', () => {
    SwalWithoutAnimation.fire({
      title: 'Drag me!',
      draggable: true,
    })

    const popup = Swal.getPopup()
    const initialRect = popup.getBoundingClientRect()
    const initialX = initialRect.left
    const initialY = initialRect.top

    dispatchMouseEvent(popup, 'mousedown', { clientX: initialX, clientY: initialY })
    dispatchMouseEvent(document.body, 'mousemove', { clientX: initialX + 10, clientY: initialY + 10 })
    dispatchMouseEvent(popup, 'mouseup')
    dispatchMouseEvent(document.body, 'mousemove', { clientX: initialX + 20, clientY: initialY + 20 })

    const finalRect = popup.getBoundingClientRect()
    const finalX = finalRect.left
    const finalY = finalRect.top

    expect(finalX).to.be.closeTo(initialX + 10, 0.01)
    expect(finalY).to.be.closeTo(initialY + 10, 0.01)
  })

  // `Touch` and `TouchEvent` are only available in Chrome
  if (Cypress.isBrowser('chrome')) {
    it('should drag popup with touch events', () => {
      SwalWithoutAnimation.fire({
        title: 'Drag me!',
        draggable: true,
      })

      const popup = Swal.getPopup()
      const initialRect = popup.getBoundingClientRect()
      const initialX = initialRect.left
      const initialY = initialRect.top

      dispatchTouchEvent(popup, 'touchstart', { clientX: initialX, clientY: initialY })
      dispatchTouchEvent(document.body, 'touchmove', { clientX: initialX + 10, clientY: initialY + 10 })
      dispatchTouchEvent(popup, 'touchend')
      dispatchTouchEvent(document.body, 'touchmove', { clientX: initialX + 20, clientY: initialY + 20 })

      const finalRect = popup.getBoundingClientRect()
      const finalX = finalRect.left
      const finalY = finalRect.top

      expect(finalX).to.be.closeTo(initialX + 10, 0.01)
      expect(finalY).to.be.closeTo(initialY + 10, 0.01)
    })
  }
})

describe('grow', () => {
  it('grow row', () => {
    Swal.fire({
      grow: 'row',
    })
    const containerStyles = window.getComputedStyle(Swal.getContainer())
    expect(Swal.getPopup().clientWidth).to.equal(
      parseInt(
        Swal.getContainer().clientWidth -
          parseFloat(containerStyles.paddingLeft) -
          parseFloat(containerStyles.paddingRight)
      )
    )
  })

  it('grow column', () => {
    Swal.fire({
      grow: 'column',
    })
    const containerStyles = window.getComputedStyle(Swal.getContainer())
    expect(Swal.getPopup().clientHeight).to.equal(
      parseInt(Swal.getContainer().clientHeight - parseFloat(containerStyles.paddingTop) * 2)
    )
  })

  it('grow fullscreen', () => {
    Swal.fire({
      grow: 'fullscreen',
    })
    const containerStyles = window.getComputedStyle(Swal.getContainer())

    expect(Swal.getPopup().clientWidth).to.equal(
      parseInt(
        Swal.getContainer().clientWidth -
          parseFloat(containerStyles.paddingLeft) -
          parseFloat(containerStyles.paddingRight)
      )
    )

    expect(Swal.getPopup().clientHeight).to.equal(
      parseInt(Swal.getContainer().clientHeight - parseFloat(containerStyles.paddingTop) * 2)
    )
  })
})

describe('html', () => {
  it('HTMLElement as html', () => {
    const form = document.createElement('form')
    const div = document.createElement('div')
    div.appendChild(document.createElement('label'))
    div.appendChild(document.createElement('input'))
    form.appendChild(div)

    Swal.fire({
      html: form,
    })
    expect(Swal.getHtmlContainer().innerHTML).to.equal('<form><div><label></label><input></div></form>')
  })

  it('Error as html', () => {
    const error = new Error()
    error.message = 'something is broken'

    Swal.fire({
      html: error,
    })
    expect(Swal.getHtmlContainer().innerHTML).to.equal('Error: something is broken')
  })
})

describe('icon', () => {
  it('The popup should have the icon class', () => {
    for (const icon in iconTypes) {
      SwalWithoutAnimation.fire({ icon })
      expect(Swal.getPopup().classList.contains(swalClasses[`icon-${icon}`])).to.equal(true)
    }
  })

  it('should throw console error about invalid icon', () => {
    const spy = cy.spy(console, 'error')
    Swal.fire({
      icon: 'invalid-icon',
    })
    expect(
      spy.calledWith(
        'SweetAlert2: Unknown icon! Expected "success", "error", "warning", "info" or "question", got "invalid-icon"'
      )
    ).to.equal(true)

    // should behave the same way as empty object would be passed
    expect(isVisible(Swal.getConfirmButton())).to.equal(true)
    expect(isHidden(Swal.getCancelButton())).to.equal(true)
    expect(Swal.getTitle().textContent).to.equal('')
    expect(Swal.getHtmlContainer().textContent).to.equal('')
    expect(isHidden(Swal.getFooter())).to.equal(true)
  })

  it('should not add a color scheme listener for each popup', () => {
    SwalWithoutAnimation.fire({ icon: 'success' })
    const spy = cy.spy(window, 'matchMedia')
    SwalWithoutAnimation.fire({ icon: 'success' })
    SwalWithoutAnimation.fire({ icon: 'error' })
    expect(spy.callCount).to.equal(0)
  })

  it('Success icon with custom HTML (iconHtml)', () => {
    Swal.fire({
      icon: 'success',
      iconHtml: '<i class="fa fa-circle"></i>',
    })

    expect(Swal.getIcon().innerHTML).to.equal('<div class="swal2-icon-content"><i class="fa fa-circle"></i></div>')
  })

  it('Undefined icon with custom HTML (iconHtml)', () => {
    Swal.fire({
      icon: undefined,
      iconHtml: '<i class="fa fa-circle"></i>',
    })

    expect(Swal.getIcon().innerHTML).to.equal('<div class="swal2-icon-content"><i class="fa fa-circle"></i></div>')
  })

  it('Question icon with custom color (iconColor)', () => {
    SwalWithoutAnimation.fire({
      icon: 'question',
      iconColor: 'red',
    })
    expect(Swal.getIcon().style.color).to.equal('red')
    expect(Swal.getIcon().style.borderColor).to.equal('red')

    SwalWithoutAnimation.fire({
      icon: 'success',
      iconColor: 'red',
    })
    expect(Swal.getIcon().style.color).to.equal('red')
    expect(Swal.getIcon().style.borderColor).to.equal('red')
    expect(Swal.getIcon().querySelector('.swal2-success-line-tip').style.backgroundColor).to.equal('red')
    expect(Swal.getIcon().querySelector('.swal2-success-line-long').style.backgroundColor).to.equal('red')
    expect(Swal.getIcon().querySelector('.swal2-success-ring').style.borderColor).to.equal('red')

    SwalWithoutAnimation.fire({
      icon: 'error',
      iconColor: 'red',
    })
    expect(Swal.getIcon().style.color).to.equal('red')
    expect(Swal.getIcon().style.borderColor).to.equal('red')
    expect(Swal.getIcon().querySelector('.swal2-x-mark-line-left').style.backgroundColor).to.equal('red')
    expect(Swal.getIcon().querySelector('.swal2-x-mark-line-right').style.backgroundColor).to.equal('red')
  })
})

describe('image', () => {
  it('imageUrl, imageWidth, imageHeight', () => {
    Swal.fire({
      imageUrl: 'https://sweetalert2.github.io/images/swal2-logo.png',
      imageWidth: 498,
      imageHeight: 84,
    })
    expect(Swal.getImage().src).to.equal('https://sweetalert2.github.io/images/swal2-logo.png')
    expect(Swal.getImage().style.width).to.equal('498px')
    expect(Swal.getImage().style.height).to.equal('84px')
  })

  it('image dimensions in custom CSS units', () => {
    Swal.fire({
      imageUrl: 'https://sweetalert2.github.io/images/swal2-logo.png',
      imageWidth: '50%',
      imageHeight: '3em',
    })
    expect(Swal.getImage().style.width).to.equal('50%')
    expect(Swal.getImage().style.height).to.equal('3em')
  })

  it('image alt text', () => {
    Swal.fire({
      imageUrl: '/assets/swal2-logo.png',
      imageAlt: 'Custom icon',
    })
    expect(Swal.getImage().getAttribute('alt')).to.equal('Custom icon')
  })
})

describe('padding', () => {
  it('padding should allow 0', () => {
    Swal.fire({
      padding: 0,
    })
    expect(Swal.getPopup().style.padding).to.equal('0px')
  })

  it('padding should allow a number', () => {
    Swal.fire({
      padding: 15,
    })
    expect(Swal.getPopup().style.padding).to.equal('15px')
  })

  it('padding should allow a string', () => {
    Swal.fire({
      padding: '2rem',
    })
    expect(Swal.getPopup().style.padding).to.equal('2rem')
  })

  it('padding should be empty with undefined', () => {
    Swal.fire({
      padding: undefined,
    })
    expect(Swal.getPopup().style.padding).to.equal('')
  })

  it('padding should be empty with an object', () => {
    Swal.fire({
      padding: {},
    })
    expect(Swal.getPopup().style.padding).to.equal('')
  })

  it('padding should be empty with an array', () => {
    Swal.fire({
      padding: [],
    })
    expect(Swal.getPopup().style.padding).to.equal('')
  })

  it('padding should be empty with `true`', () => {
    Swal.fire({
      padding: true,
    })
    expect(Swal.getPopup().style.padding).to.equal('')
  })
})

describe('position', () => {
  class PositionChecker {
    constructor(container, offset) {
      this._offset = offset
      this._containerTop = container === window ? 0 : container.offsetTop
      this._containerCenter =
        container === window ? window.innerHeight / 2 : container.offsetTop + container.clientHeight / 2
      this._containerBottom = container === window ? window.innerHeight : container.offsetTop + container.clientHeight
      this._containerLeft = container === window ? 0 : container.offsetLeft
      this._containerMiddle =
        container === window ? window.innerWidth / 2 : container.offsetLeft + container.clientWidth / 2
      this._containerRight = container === window ? window.innerWidth : container.offsetLeft + container.clientWidth

      this._checkFunctions = {
        top: this.isTop.bind(this),
        center: this.isCenter.bind(this),
        bottom: this.isBottom.bind(this),
        left: this.isLeft.bind(this),
        middle: this.isMiddle.bind(this),
        right: this.isRight.bind(this),
      }
    }

    isTop(clientRect) {
      return Math.abs(clientRect.top - (this._containerTop + this._offset)) < 1
    }

    isCenter(clientRect) {
      const rectCenter = clientRect.top + clientRect.height / 2
      return Math.abs(rectCenter - this._containerCenter) < 1
    }

    isBottom(clientRect) {
      return Math.abs(clientRect.bottom - (this._containerBottom - this._offset)) < 1
    }

    isLeft(clientRect) {
      return Math.abs(clientRect.left - (this._containerLeft + this._offset)) < 1
    }

    isMiddle(clientRect) {
      const clientMiddle = clientRect.left + clientRect.width / 2
      return Math.abs(clientMiddle - this._containerMiddle) < 1
    }

    isRight(clientRect) {
      return Math.abs(clientRect.right - (this._containerRight - this._offset)) < 1
    }

    check(pos, clientRect) {
      const verPos = pos.split('-')[0]
      const horPos = pos.split('-')[1] || 'middle'
      return this._checkFunctions[verPos](clientRect) && this._checkFunctions[horPos](clientRect)
    }
  }

  const allowedPositions = [
    'top-left',
    'top',
    'top-right',
    'center-left',
    'center',
    'center-right',
    'bottom-left',
    'bottom',
    'bottom-right',
  ]

  it('Modal positions', () => {
    console.warn = () => true // Suppress the warnings

    const checkPosition = new PositionChecker(window, 10)

    allowedPositions.forEach((position) => {
      SwalWithoutAnimation.fire({ position: position })
      const swalRect = document.querySelector('.swal2-popup').getBoundingClientRect()
      expect(
        checkPosition.check(position, swalRect),
        `modal position: ${position} \n Swal: (${swalRect.top}, ${swalRect.right}, ${swalRect.bottom}, ${swalRect.left})x(${swalRect.height}, ${swalRect.width})\n Window: (${window.innerHeight} ${window.innerWidth})`
      ).to.equal(true)
      Swal.close()
    })
  })

  it('Toast positions', () => {
    console.warn = () => true // Suppress the warnings

    const checkPosition = new PositionChecker(window, 0)

    allowedPositions.forEach((position) => {
      SwalWithoutAnimation.fire({ toast: 'true', position: position })
      const swalRect = document.querySelector('.swal2-container').getBoundingClientRect()
      expect(
        checkPosition.check(position, swalRect),
        `toast position:: ${position} \n Swal: (${swalRect.top}, ${swalRect.right}, ${swalRect.bottom}, ${swalRect.left})x(${swalRect.height}, ${swalRect.width})\n Window: (${window.innerHeight} ${window.innerWidth})`
      ).to.equal(true)
      Swal.close()
    })
  })

  it('Modal positions with target', () => {
    console.warn = () => true // Suppress the warnings

    const targetWidth = 600
    const targetHeight = 300

    // Add custom style
    const style = document.createElement('style')
    style.innerHTML += '.position-absolute { position: absolute; }'
    document.body.appendChild(style)

    // Create target container
    const dummyTargetElement = Object.assign(document.createElement('div'), { id: 'dummy-target' })
    dummyTargetElement.setAttribute('style', `width: ${targetWidth}px; height: ${targetHeight}px; position: relative;`)
    document.body.appendChild(dummyTargetElement)

    const checkPosition = new PositionChecker(dummyTargetElement, 10)

    allowedPositions.forEach((position) => {
      SwalWithoutAnimation.fire({
        target: '#dummy-target',
        customClass: { container: 'position-absolute' },
        position: position,
      })
      const swalRect = document.querySelector('.swal2-popup').getBoundingClientRect()
      expect(
        checkPosition.check(position, swalRect),
        `modal position with target: ${position} \n Swal: (${swalRect.top}, ${swalRect.right}, ${swalRect.bottom}, ${swalRect.left})x(${swalRect.height}, ${swalRect.width})`
      ).to.equal(true)
      Swal.close()
    })

    dummyTargetElement.remove() // Remove target element before next test
  })

  it('Toast positions with target', () => {
    console.warn = () => true // Suppress the warnings

    const targetWidth = 600
    const targetHeight = 300

    const style = document.createElement('style')
    style.innerHTML += '.position-absolute { position: absolute; }'
    document.body.appendChild(style)

    const dummyTargetElement = Object.assign(document.createElement('div'), { id: 'dummy-target' })
    dummyTargetElement.setAttribute('style', `width: ${targetWidth}px; height: ${targetHeight}px; position: relative;`)
    document.body.appendChild(dummyTargetElement)

    const checkPosition = new PositionChecker(dummyTargetElement, 0)

    allowedPositions.forEach((position) => {
      SwalWithoutAnimation.fire({
        target: '#dummy-target',
        customClass: { container: 'position-absolute' },
        toast: 'true',
        position: position,
      })
      const swalRect = document.querySelector('.swal2-container').getBoundingClientRect()
      expect(
        checkPosition.check(position, swalRect),
        `toast position with target: ${position}\n Swal: (${swalRect.top}, ${swalRect.right}, ${swalRect.bottom}, ${swalRect.left})x(${swalRect.height}, ${swalRect.width})`
      ).to.equal(true)
      Swal.close()
    })

    dummyTargetElement.remove() // Remove target element before next test
  })
})

describe('inputValidator', () => {
  it('should not run preConfirm if the popup is closing when the validator resolves', (done) => {
    let resolveValidator
    const preConfirm = cy.spy()
    Swal.fire({
      input: 'text',
      inputValidator: () => new Promise((resolve) => (resolveValidator = resolve)),
      preConfirm,
    })
    Swal.clickConfirm()

    setTimeout(() => {
      Swal.close()
      resolveValidator()
      setTimeout(() => {
        expect(preConfirm.called).to.equal(false)
        done()
      }, TIMEOUT)
    }, TIMEOUT)
  })

  it('should ignore the validator result after the popup was closed', (done) => {
    let resolveValidator
    const preConfirm = cy.spy()
    SwalWithoutAnimation.fire({
      input: 'text',
      inputValidator: () => new Promise((resolve) => (resolveValidator = resolve)),
      preConfirm,
      didDestroy: () => {
        setTimeout(() => {
          resolveValidator()
          setTimeout(() => {
            expect(preConfirm.called).to.equal(false)
            done()
          }, TIMEOUT)
        })
      },
    })
    Swal.clickConfirm()
    setTimeout(() => Swal.close())
  })

  it('inputValidator promise is rejected', (done) => {
    let thenTriggered = false
    SwalWithoutAnimation.fire({
      input: 'text',
      inputValidator: () => Promise.reject(new Error('validator failed')),
    })
      .then(() => {
        thenTriggered = true
      })
      .catch((error) => {
        expect(thenTriggered).to.equal(false)
        expect(error.message).to.equal('validator failed')
        done()
      })
    Swal.clickConfirm()
  })

  it('inputValidator throws an error', (done) => {
    SwalWithoutAnimation.fire({
      input: 'text',
      inputValidator: () => {
        throw new Error('validator failed')
      },
    })
      .then(() => {})
      .catch((error) => {
        expect(error.message).to.equal('validator failed')
        done()
      })
    Swal.clickConfirm()
  })
})

describe('preConfirm', () => {
  it('preConfirm return false', () => {
    SwalWithoutAnimation.fire({
      preConfirm: () => false,
    })
    Swal.clickConfirm()
    expect(Swal.isVisible()).to.equal(true)
  })

  it('preConfirm return false should keep focus where it was', (done) => {
    SwalWithoutAnimation.fire({
      preConfirm: () => false,
    })
    Swal.clickConfirm()
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      expect(document.activeElement).to.equal(Swal.getConfirmButton())
      done()
    }, TIMEOUT)
  })

  it('preConfirm return false with input should keep focus on the input', (done) => {
    SwalWithoutAnimation.fire({
      input: 'text',
      preConfirm: () => false,
    })
    Swal.getInput().focus()
    Swal.clickConfirm()
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      expect(document.activeElement).to.equal(Swal.getInput())
      done()
    }, TIMEOUT)
  })

  it('preConfirm should preserve focus set inside preConfirm (e.g. reportValidity)', (done) => {
    const form = document.createElement('form')
    const input = document.createElement('input')
    input.type = 'text'
    input.required = true
    form.appendChild(input)

    SwalWithoutAnimation.fire({
      html: form,
      preConfirm: () => {
        if (!form.reportValidity()) {
          return false
        }
      },
    })
    Swal.clickConfirm()
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      expect(document.activeElement).to.equal(input)
      done()
    }, TIMEOUT)
  })

  it('preConfirm custom value', (done) => {
    SwalWithoutAnimation.fire({
      preConfirm: () => 'Some data from preConfirm',
    }).then((result) => {
      expect(result.value).to.equal('Some data from preConfirm')
      done()
    })
    Swal.clickConfirm()
  })

  it('preConfirm returns 0', (done) => {
    SwalWithoutAnimation.fire({
      preConfirm: () => 0,
    }).then((result) => {
      expect(result.value).to.equal(0)
      done()
    })
    Swal.clickConfirm()
  })

  it('preConfirm returns object containing toPromise', (done) => {
    SwalWithoutAnimation.fire({
      didOpen: () => Swal.clickConfirm(),
      preConfirm: () => ({
        toPromise: () => Promise.resolve(0),
      }),
    }).then((result) => {
      expect(result.value).to.equal(0)
      done()
    })
  })

  it('preConfirm promise is rejected', (done) => {
    let thenTriggered = false
    const errorMsg = 'message1'
    SwalWithoutAnimation.fire({
      preConfirm: () => {
        return Promise.reject(new Error(errorMsg))
      },
    })
      .then(() => {
        thenTriggered = true
      })
      .catch((result) => {
        expect(thenTriggered).to.equal(false)
        expect(result.message).to.equal(errorMsg)
        done()
      })
    Swal.clickConfirm()
    expect(Swal.isVisible()).to.equal(true)
  })

  it('preConfirm promise is rejected, with await', async () => {
    let caughtError
    setTimeout(() => Swal.clickConfirm())
    try {
      await SwalWithoutAnimation.fire({
        preConfirm: () => Promise.reject(new Error('message1')),
      })
    } catch (error) {
      caughtError = error
    }
    expect(caughtError.message).to.equal('message1')
  })

  it('preConfirm promise is rejected, with the second argument of then()', (done) => {
    SwalWithoutAnimation.fire({
      preConfirm: () => Promise.reject(new Error('message1')),
    }).then(
      () => {},
      (error) => {
        expect(error.message).to.equal('message1')
        done()
      }
    )
    Swal.clickConfirm()
  })

  it('preConfirm promise is rejected with a swal chain inside preConfirm', (done) => {
    let thenTriggered = false
    const errorMsg = 'message1'
    SwalWithoutAnimation.fire({
      preConfirm: () => {
        return SwalWithoutAnimation.fire({
          preConfirm: () => {
            return Promise.reject(new Error(errorMsg))
          },
          didOpen: () => {
            Swal.clickConfirm()
          },
        }).then(() => {
          thenTriggered = true
        })
      },
    })
      .then(() => {
        thenTriggered = true
      })
      .catch((result) => {
        expect(thenTriggered).to.equal(false)
        expect(result.message).to.equal(errorMsg)
        done()
      })
    Swal.clickConfirm()
    expect(Swal.isVisible()).to.equal(true)
  })

  it('should complete the promise when calling showValidationMessage() inside preConfirm', (done) => {
    Swal.fire({
      showCancelButton: true,
      preConfirm: () => {
        Swal.showValidationMessage('Now click the cancel button')
      },
      didOpen: () => {
        Swal.clickConfirm()
      },
    }).then(() => {
      done()
    })
    Swal.clickCancel()
  })
})

describe('preDeny', () => {
  it('preDeny return false', () => {
    SwalWithoutAnimation.fire({
      showDenyButton: true,
      preDeny: (value) => {
        expect(value).to.equal(false)
        return false
      },
    })
    Swal.clickDeny()
    expect(Swal.isVisible()).to.equal(true)
  })

  it('preDeny return false should keep focus where it was', (done) => {
    SwalWithoutAnimation.fire({
      showDenyButton: true,
      preDeny: () => false,
    })
    Swal.getDenyButton().focus()
    Swal.clickDeny()
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      expect(document.activeElement).to.equal(Swal.getDenyButton())
      done()
    }, TIMEOUT)
  })

  it('should keep the popup open when calling showValidationMessage() inside preDeny', (done) => {
    SwalWithoutAnimation.fire({
      input: 'textarea',
      showDenyButton: true,
      showLoaderOnDeny: true,
      returnInputValueOnDeny: true,
      preDeny: (reason) => {
        if (!reason) {
          Swal.showValidationMessage('The reason is required')
        }
      },
    }).then((result) => {
      expect(result).to.eql({ isConfirmed: false, isDenied: true, isDismissed: false, value: 'Too expensive' })
      done()
    })
    Swal.clickDeny()
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      expect(Swal.isLoading()).to.equal(false)
      expect(Swal.getDenyButton().disabled).to.equal(false)
      expect(isVisible(Swal.getDenyButton())).to.equal(true)
      expect(Swal.getValidationMessage().textContent).to.equal('The reason is required')

      Swal.getInput().value = 'Too expensive'
      Swal.clickDeny()
    }, TIMEOUT)
  })

  it('should complete the promise when calling showValidationMessage() inside preDeny', (done) => {
    SwalWithoutAnimation.fire({
      showDenyButton: true,
      showCancelButton: true,
      preDeny: () => {
        Swal.showValidationMessage('Now click the cancel button')
      },
    }).then((result) => {
      expect(result.dismiss).to.equal(Swal.DismissReason.cancel)
      done()
    })
    Swal.clickDeny()
    setTimeout(() => {
      Swal.clickCancel()
    }, TIMEOUT)
  })

  it('preDeny should close the popup when the validation message is left from the confirm button', (done) => {
    SwalWithoutAnimation.fire({
      input: 'text',
      showDenyButton: true,
      inputValidator: (value) => !value && 'The value is required',
      preDeny: () => {},
    }).then((result) => {
      expect(result.isDenied).to.equal(true)
      done()
    })
    Swal.clickConfirm()
    setTimeout(() => {
      expect(isVisible(Swal.getValidationMessage())).to.equal(true)
      Swal.clickDeny()
    }, TIMEOUT)
  })

  it('should complete the promise when a popup opened inside preDeny is cancelled with a validation message', (done) => {
    Swal.fire({
      showDenyButton: true,
      preDeny: () => {
        const reasonPopup = Swal.fire({
          input: 'text',
          showCancelButton: true,
          inputValidator: (value) => !value && 'The reason is required',
        })
        Swal.clickConfirm()
        setTimeout(() => {
          expect(isVisible(Swal.getValidationMessage())).to.equal(true)
          Swal.clickCancel()
        }, TIMEOUT * 2)
        return reasonPopup.then(() => {})
      },
    }).then((result) => {
      expect(result.isDenied).to.equal(true)
      done()
    })
    Swal.clickDeny()
  })

  it('preDeny custom value', (done) => {
    SwalWithoutAnimation.fire({
      showDenyButton: true,
      input: 'text',
      inputValue: 'Initial input value',
      returnInputValueOnDeny: true,
      preDeny: (value) => `${value} + Some data from preDeny`,
    }).then((result) => {
      expect(result.value).to.equal('Initial input value + Some data from preDeny')
      done()
    })
    Swal.clickDeny()
  })

  it('preDeny returns 0', (done) => {
    SwalWithoutAnimation.fire({
      showDenyButton: true,
      preDeny: () => 0,
    }).then((result) => {
      expect(result.value).to.equal(0)
      done()
    })
    Swal.clickDeny()
  })

  it('preDeny returns object containing toPromise', (done) => {
    SwalWithoutAnimation.fire({
      showDenyButton: true,
      didOpen: () => Swal.clickDeny(),
      preDeny: () => ({
        toPromise: () => Promise.resolve(0),
      }),
    }).then((result) => {
      expect(result.value).to.equal(0)
      done()
    })
  })

  it('preDeny promise is rejected', (done) => {
    let thenTriggered = false
    const errorMsg = 'message1'
    SwalWithoutAnimation.fire({
      preDeny: () => {
        return Promise.reject(new Error(errorMsg))
      },
    })
      .then(() => {
        thenTriggered = true
      })
      .catch((result) => {
        expect(thenTriggered).to.equal(false)
        expect(result.message).to.equal(errorMsg)
        done()
      })
    Swal.clickDeny()
    expect(Swal.isVisible()).to.equal(true)
  })

  it('preDeny promise is rejected with a swal chain inside preDeny', (done) => {
    let thenTriggered = false
    const errorMsg = 'message1'
    SwalWithoutAnimation.fire({
      preDeny: () => {
        return SwalWithoutAnimation.fire({
          preDeny: () => {
            return Promise.reject(new Error(errorMsg))
          },
          didOpen: () => {
            Swal.clickDeny()
          },
        }).then(() => {
          thenTriggered = true
        })
      },
    })
      .then(() => {
        thenTriggered = true
      })
      .catch((result) => {
        expect(thenTriggered).to.equal(false)
        expect(result.message).to.equal(errorMsg)
        done()
      })
    Swal.clickDeny()
    expect(Swal.isVisible()).to.equal(true)
  })
})

describe('progressSteps', () => {
  it('current .swal2-progress-step', (done) => {
    SwalWithoutAnimation.fire({
      progressSteps: ['1', '2', '3'],
      currentProgressStep: 0,
      didOpen: () => {
        expect(
          Swal.getProgressSteps().querySelector('.swal2-progress-step').classList.contains('swal2-active-progress-step')
        ).to.equal(true)
        done()
      },
    })
  })
})

describe('showClass + hideClass', () => {
  it('showClass + hideClass', (done) => {
    Swal.fire({
      title: 'Custom animation with Animate.css',
      showClass: {
        popup: 'animated fadeInDown faster',
      },
      hideClass: {
        popup: 'animated fadeOutUp faster',
      },
      didClose: () => {
        expect(Swal.isVisible()).to.equal(false)
        done()
      },
    })
    Swal.close()
  })
})

describe('stopKeydownPropagation', () => {
  it('stopKeydownPropagation', (done) => {
    const handler = (e) => {
      expect(e.key).to.equal('Escape')
      document.body.removeEventListener('keydown', handler)
      done()
    }
    document.body.addEventListener('keydown', handler)

    SwalWithoutAnimation.fire({
      title: 'Esc me and I will propagate keydown',
      didOpen: () => triggerKeydownEvent(SwalWithoutAnimation.getPopup(), 'Escape'),
      stopKeydownPropagation: false,
    })
  })
})

describe('target', () => {
  it('target', () => {
    console.warn = () => true // Suppress the warnings
    Swal.fire('Default target')
    expect(document.body).to.equal(Swal.getContainer().parentNode)
    Swal.close()

    const dummyTargetElement = Object.assign(document.createElement('div'), { id: 'dummy-target' })
    document.body.appendChild(dummyTargetElement)

    Swal.fire({ title: 'Custom valid target (string)', target: '#dummy-target' }) // switch targets
    expect(Swal.getContainer().parentNode).to.equal(dummyTargetElement)
    Swal.close()

    Swal.fire({ title: 'Custom invalid target (string)', target: 'lorem_ipsum' }) // switch targets
    expect(Swal.getContainer().parentNode).to.equal(document.body)
    Swal.close()

    Swal.fire({ title: 'Custom valid target (element)', target: dummyTargetElement })
    expect(Swal.getContainer().parentNode).to.equal(dummyTargetElement)
    Swal.close()

    Swal.fire({ title: 'Custom invalid target (element)', target: true })
    expect(document.body).to.equal(Swal.getContainer().parentNode)
    Swal.close()
  })
})

describe('template', () => {
  it('template as HTMLTemplateElement', () => {
    const template = document.createElement('template')
    template.id = 'my-template'
    template.innerHTML = `
      <swal-title>Are you sure?</swal-title>
      <swal-html>You won't be able to revert this!</swal-html>
      <swal-icon type="success"></swal-icon>
      <swal-image src="https://sweetalert2.github.io/images/SweetAlert2.png" width="300" height="60" alt="safdsafd"></swal-image>
      <swal-input type="select" placeholder="placeholderrr" value="b" label="input label">
        <swal-input-option value="a">aa</swal-input-option>
        <swal-input-option value="b">bb</swal-input-option>
      </swal-input>
      <swal-param name="inputAttributes" value='{ "hey": "there" }'></swal-param>
      <swal-param name="customClass" value='{ "popup": "my-popup" }'></swal-param>
      <swal-param name="showConfirmButton" value="false"></swal-param>
      <swal-param name="showCloseButton" value="true"></swal-param>
      <swal-param name="reverseButtons" value="true"></swal-param>
      <swal-param name="width" value="200"></swal-param>
      <swal-param name="closeButtonHtml" value="-"></swal-param>
      <swal-button type="deny" color="red">Denyyy</swal-button>
      <swal-button type="cancel" aria-label="no no">Nooo</swal-button>
      <swal-footer>footerrr</swal-footer>
    `
    document.body.appendChild(template)
    SwalWithoutAnimation.fire({
      template: document.querySelector('#my-template'),
    })
    expect(Swal.getPopup().classList.contains('my-popup')).to.equal(true)
    expect(Swal.getTitle().textContent).to.equal('Are you sure?')
    expect(Swal.getImage().src).to.equal('https://sweetalert2.github.io/images/SweetAlert2.png')
    expect(Swal.getImage().style.width).to.equal('300px')
    expect(Swal.getImage().style.height).to.equal('60px')
    expect(Swal.getInput().classList.contains('swal2-select')).to.equal(true)
    expect($('.swal2-input-label').innerHTML).to.equal('input label')
    expect(Swal.getInput().getAttribute('hey')).to.equal('there')
    expect(Swal.getInput().querySelectorAll('option').length).to.equal(3)
    expect($('.swal2-select option:nth-child(1)').innerHTML).to.equal('placeholderrr')
    expect($('.swal2-select option:nth-child(1)').disabled).to.equal(true)
    expect($('.swal2-select option:nth-child(2)').innerHTML).to.equal('aa')
    expect($('.swal2-select option:nth-child(2)').value).to.equal('a')
    expect($('.swal2-select option:nth-child(3)').innerHTML).to.equal('bb')
    expect($('.swal2-select option:nth-child(3)').value).to.equal('b')
    expect($('.swal2-select option:nth-child(3)').selected).to.equal(true)
    expect(isHidden(Swal.getConfirmButton())).to.equal(true)
    expect(isVisible(Swal.getCancelButton())).to.equal(true)
    expect(window.getComputedStyle(Swal.getDenyButton()).backgroundColor).to.equal('rgb(255, 0, 0)')
    expect(Swal.getPopup().style.width).to.equal('200px')
    expect(isVisible(Swal.getDenyButton())).to.equal(true)
    expect(Swal.getCancelButton().nextSibling).to.equal(Swal.getDenyButton())
    expect(Swal.getCancelButton().getAttribute('aria-label')).to.equal('no no')
    expect(isVisible(Swal.getCloseButton())).to.equal(true)
    expect(Swal.getCloseButton().innerHTML).to.equal('-')
    expect(isVisible(Swal.getFooter())).to.equal(true)
    expect(Swal.getFooter().innerHTML).to.equal('footerrr')
  })

  it('keeps the order of numeric swal-input-option values', () => {
    const template = document.createElement('template')
    template.innerHTML = `
      <swal-input type="select">
        <swal-input-option value="2026">2026</swal-input-option>
        <swal-input-option value="2025">2025</swal-input-option>
        <swal-input-option value="2024">2024</swal-input-option>
      </swal-input>
    `
    SwalWithoutAnimation.fire({ template })
    const values = Array.from(Swal.getInput().querySelectorAll('option')).map((option) => option.value)
    expect(values).to.deep.equal(['2026', '2025', '2024'])

    const radioTemplate = document.createElement('template')
    radioTemplate.innerHTML = `
      <swal-input type="radio">
        <swal-input-option value="2026">2026</swal-input-option>
        <swal-input-option value="2025">2025</swal-input-option>
        <swal-input-option value="2024">2024</swal-input-option>
      </swal-input>
    `
    SwalWithoutAnimation.fire({ template: radioTemplate })
    const radioValues = Array.from(Swal.getPopup().querySelectorAll('.swal2-radio input')).map((input) => input.value)
    expect(radioValues).to.deep.equal(['2026', '2025', '2024'])
  })

  it('template as string', () => {
    const template = document.createElement('template')
    template.id = 'my-template-string'
    template.innerHTML = '<swal-title>Are you sure?</swal-title>'
    document.body.appendChild(template)
    const mixin = SwalWithoutAnimation.mixin({
      title: 'this title should be overridden by template',
    })
    mixin.fire({
      template: '#my-template-string',
    })
    expect(Swal.getTitle().textContent).to.equal('Are you sure?')
  })

  it('swal-param with the string values of grow and backdrop', () => {
    const template = document.createElement('template')
    template.innerHTML = `
      <swal-param name="grow" value="row"></swal-param>
      <swal-param name="backdrop" value="rgb(1, 2, 3)"></swal-param>
    `
    SwalWithoutAnimation.fire({ template })
    expect(Swal.getContainer().classList.contains('swal2-grow-row')).to.equal(true)
    expect(Swal.getContainer().style.background).to.equal('rgb(1, 2, 3)')
  })

  it('swal-param with the boolean values of grow and backdrop', () => {
    const template = document.createElement('template')
    template.innerHTML = `
      <swal-param name="grow" value="false"></swal-param>
      <swal-param name="backdrop" value="true"></swal-param>
    `
    SwalWithoutAnimation.fire({ template })
    expect(Swal.getContainer().className).not.to.contain('swal2-grow')
    expect(Swal.getContainer().style.background).to.equal('')
    expect(document.body.classList.contains('swal2-no-backdrop')).to.equal(false)

    template.innerHTML = '<swal-param name="backdrop" value="false"></swal-param>'
    SwalWithoutAnimation.fire({ template })
    expect(document.body.classList.contains('swal2-no-backdrop')).to.equal(true)
  })

  it('swal-function-param', (done) => {
    const _consoleLog = console.log
    const spy = cy.spy(console, 'log')
    const template = document.createElement('template')
    template.id = 'my-template-function-param'
    const didOpen = (modal) => {
      console.log(modal.querySelector('.swal2-title').innerText)
    }
    template.innerHTML = `
      <swal-title>Function param</swal-title>
      <swal-function-param name="didOpen" value="${didOpen}"></swal-function-param>
    `
    document.body.appendChild(template)
    SwalWithoutAnimation.fire({
      template: '#my-template-function-param',
    })
    setTimeout(() => {
      expect(spy.calledWith('Function param')).to.equal(true)
      console.log = _consoleLog
      done()
    })
  })

  it('should throw a warning when attempting to use unrecognized elements and attributes', () => {
    const spy = cy.spy(console, 'warn')
    const template = document.createElement('template')
    template.id = 'my-template-with-unexpected-attributes'
    template.innerHTML = `
      <swal-html>Check out this <a>link</a>!</swal-html>
      <swal-foo>bar</swal-foo>
      <swal-title value="hey!"></swal-title>
      <swal-image src="https://sweetalert2.github.io/images/SweetAlert2.png" width="100" height="100" alt="" foo="1">Are you sure?</swal-image>
      <swal-input bar>Are you sure?</swal-input>
    `
    document.body.appendChild(template)
    const mixin = SwalWithoutAnimation.mixin({
      imageAlt: 'this alt should be overridden by template',
    })
    mixin.fire({
      imageWidth: 200, // user param should override <swal-image width="100">
      template: '#my-template-with-unexpected-attributes',
    })
    expect(Swal.getImage().src).to.equal('https://sweetalert2.github.io/images/SweetAlert2.png')
    expect(Swal.getImage().style.width).to.equal('200px')
    expect(Swal.getImage().style.height).to.equal('100px')
    expect(Swal.getImage().getAttribute('alt')).to.equal('')
    expect(Swal.getInput().type).to.equal('text')
    expect(spy.callCount).to.equal(4)
    expect(spy.getCall(0).calledWith(`SweetAlert2: Unrecognized element <swal-foo>`)).to.equal(true)
    expect(
      spy
        .getCall(1)
        .calledWith(
          `SweetAlert2: Unrecognized attribute "foo" on <swal-image>. Allowed attributes are: src, width, height, alt`
        )
    ).to.equal(true)
    expect(
      spy
        .getCall(2)
        .calledWith(
          `SweetAlert2: Unrecognized attribute "bar" on <swal-input>. Allowed attributes are: type, label, placeholder, value`
        )
    ).to.equal(true)
    expect(
      spy
        .getCall(3)
        .calledWith(
          `SweetAlert2: Unrecognized attribute "value" on <swal-title>. To set the value, use HTML within the element.`
        )
    ).to.equal(true)
  })
})

describe('validationMessage', () => {
  it('input: email + validationMessage', (done) => {
    SwalWithoutAnimation.fire({
      input: 'email',
      validationMessage: 'custom email validation message',
    })
    Swal.clickConfirm()
    setTimeout(() => {
      expect(isVisible(Swal.getValidationMessage())).to.equal(true)
      expect(Swal.getValidationMessage().textContent).to.equal('custom email validation message')
      done()
    }, TIMEOUT)
  })

  it('input: url + validationMessage', (done) => {
    SwalWithoutAnimation.fire({
      input: 'url',
      validationMessage: 'custom url validation message',
    })
    Swal.clickConfirm()
    setTimeout(() => {
      expect(isVisible(Swal.getValidationMessage())).to.equal(true)
      expect(Swal.getValidationMessage().textContent).to.equal('custom url validation message')
      done()
    }, TIMEOUT)
  })
})

describe('clickConfirm()', () => {
  it('clickConfirm() should click the confirm button', (done) => {
    Swal.fire({
      input: 'radio',
      inputOptions: {
        one: 'one',
        two: 'two',
      },
    }).then((result) => {
      expect(result).to.eql({
        value: 'two',
        isConfirmed: true,
        isDenied: false,
        isDismissed: false,
      })
      done()
    })
    $('.swal2-radio').querySelector('input[value="two"]').checked = true
    Swal.clickConfirm()
  })

  it('clickConfirm() should not fail if a popup is not visible', () => {
    SwalWithoutAnimation.fire()
    Swal.close()
    expect(Swal.isVisible()).to.equal(false)
    Swal.clickConfirm()
  })
})

describe('close()', () => {
  it('should add .swal2-hide to popup', (done) => {
    Swal.fire({
      title: 'Swal.close() test',
      willClose: () => {
        expect(Swal.getPopup().classList.contains('swal2-hide')).to.equal(true)
        done()
      },
    })
    Swal.close()
  })

  it('resolves when calling Swal.close()', (done) => {
    Swal.fire().then((result) => {
      expect(result).to.be.eql({
        isConfirmed: false,
        isDenied: false,
        isDismissed: true,
      })
      done()
    })
    Swal.close()
  })

  it('should trigger willClose', (done) => {
    Swal.fire({
      willClose: () => {
        expect(Swal.isVisible()).to.equal(true)
        done()
      },
    })
    Swal.close()
  })

  it('should trigger didClose', (done) => {
    SwalWithoutAnimation.fire({
      didClose: () => {
        expect(Swal.isVisible()).to.equal(false)
        done()
      },
    })
    Swal.close()
  })

  it('should not fail when calling Swal.fire() inside didClose', (done) => {
    SwalWithoutAnimation.fire({
      didClose: () => {
        expect(Swal.isVisible()).to.equal(false)
        SwalWithoutAnimation.fire({
          input: 'text',
          didOpen: () => {
            expect(Swal.getInput()).to.not.equal(null)
            done()
          },
        })
        expect(Swal.isVisible()).to.equal(true)
      },
    })
    Swal.close()
  })

  it('should not close the toast opened right after the modal with didClose of the modal', (done) => {
    SwalWithoutAnimation.fire({
      title: 'modal',
      didClose: () => Swal.close(),
    })
    Swal.clickConfirm()
    SwalWithoutAnimation.fire({ title: 'toast', toast: true })

    // didClose is called after the focus is restored
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      expect(Swal.getTitle().textContent).to.equal('toast')
      done()
    }, RESTORE_FOCUS_TIMEOUT + TIMEOUT)
  })

  it('should not call didClose of the modal when the toast opened right after it is already closed', (done) => {
    SwalWithoutAnimation.fire({
      title: 'modal',
      didClose: () => Swal.fire('next step'),
    })
    Swal.clickConfirm()
    SwalWithoutAnimation.fire({ title: 'toast', toast: true })
    Swal.close()

    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(false)
      done()
    }, RESTORE_FOCUS_TIMEOUT + TIMEOUT)
  })

  it('should not fail inside didClose', (done) => {
    Swal.fire({
      didClose: () => {
        Swal.close()
        expect(Swal.isVisible()).to.equal(false)
        done()
      },
    })
    Swal.close()
  })
})

describe('_destroy()', () => {
  it('should empty the private methods', (done) => {
    Swal.fire({})
    const instance = globalState.currentInstance
    Swal.fire({})
    expect(privateMethods.swalPromiseResolve.get(instance)).to.equal(undefined)
    done()
  })

  it('should empty the private props', (done) => {
    Swal.fire({})
    const instance = globalState.currentInstance
    Swal.fire({})
    expect(privateProps.innerParams.get(instance)).to.equal(undefined)
    done()
  })

  it('should empty the private methods after having received a reject of an async call', (done) => {
    let instance = null
    Swal.fire({
      preConfirm: () => new Promise((resolve, reject) => cy.wait(TIMEOUT).then(() => reject(new Error('msg3')))),
    })
      .then(() => {
        //
      })
      .catch(() => {
        expect(privateMethods.swalPromiseResolve.get(instance)).to.equal(undefined)
        done()
      })
    instance = globalState.currentInstance
    Swal.clickConfirm()
    Swal.fire({})
    expect(privateMethods.swalPromiseResolve.get(instance)).to.not.equal(undefined)
  })

  it('should empty the private methods after having received a resolve of an async call', (done) => {
    let instance = null
    Swal.fire({
      preConfirm: () => new Promise((resolve) => cy.wait(TIMEOUT).then(resolve)),
    }).then(() => {
      expect(privateMethods.swalPromiseResolve.get(instance)).to.equal(undefined)
      done()
    })
    instance = globalState.currentInstance
    Swal.clickConfirm()
    Swal.fire({})
    expect(privateMethods.swalPromiseResolve.get(instance)).to.not.equal(undefined)
  })

  it('should empty the private methods after the result of an async call in preConfirm even when another unrelated swal is fired', (done) => {
    let instance = null
    Swal.fire({
      preConfirm: () =>
        new Promise((resolve) => {
          Swal.fire({
            test: 'Unrelated Swal',
            didOpen: () => {
              expect(privateProps.innerParams.get(instance)).to.equal(undefined)
              expect(privateMethods.swalPromiseResolve.get(instance)).to.not.equal(undefined)
            },
          })
          cy.wait(TIMEOUT).then(resolve)
        }),
    }).then(() => {
      expect(privateMethods.swalPromiseResolve.get(instance)).to.equal(undefined)
      done()
    })
    instance = globalState.currentInstance
    Swal.clickConfirm()
  })

  it('should destroy privateMethods after the result of an async call in preDeny even when another unrelated swal is fired', (done) => {
    let instance = null
    Swal.fire({
      preDeny: () =>
        new Promise((resolve) => {
          Swal.fire({
            test: 'Unrelated Swal',
            didOpen: () => {
              expect(privateProps.innerParams.get(instance)).to.equal(undefined)
              expect(privateMethods.swalPromiseResolve.get(instance)).to.not.equal(undefined)
            },
          })
          cy.wait(TIMEOUT).then(resolve)
        }),
    }).then(() => {
      expect(privateMethods.swalPromiseResolve.get(instance)).to.equal(undefined)
      done()
    })
    instance = globalState.currentInstance
    Swal.clickDeny()
  })

  it('should destroy privateMethods after having received the result of the chained swal', (done) => {
    let instance = null
    let isResolved = false
    Swal.fire({
      preConfirm: () => {
        return Swal.fire({
          preConfirm: () => {
            return Promise.resolve()
          },
          didOpen: () => {
            expect(isResolved).to.equal(false)
            expect(privateMethods.swalPromiseResolve.get(instance)).to.not.equal(undefined)
            Swal.clickConfirm()
          },
        })
      },
    }).then(() => {
      isResolved = true
      expect(privateMethods.swalPromiseResolve.get(instance)).to.equal(undefined)
      done()
    })
    instance = globalState.currentInstance
    Swal.clickConfirm()
  })
})

describe('getFocusableElements() method', () => {
  it('getFocusableElements', () => {
    Swal.fire({
      input: 'text',
      html: `
        <button tabindex="-1"> tabindex -1 </button>
        <div tabindex="0">tabindex 0</div>
        <div tabindex="3">tabindex 3</div>
        <div tabindex="2">tabindex 2.1</div>
        <div tabindex="2">tabindex 2.2</div>
        <div tabindex="1">tabindex 1</div>
      `,
      showDenyButton: true,
      showCancelButton: true,
      showCloseButton: true,
    })
    const focusableElements = Swal.getFocusableElements()
    expect(focusableElements.length).to.equal(10)
    expect(focusableElements[0].textContent).to.equal('tabindex 1')
    expect(focusableElements[1].textContent).to.equal('tabindex 2.1')
    expect(focusableElements[2].textContent).to.equal('tabindex 2.2')
    expect(focusableElements[3].textContent).to.equal('tabindex 3')
    expect(focusableElements[4]).to.equal(Swal.getCloseButton())
    expect(focusableElements[5].textContent).to.equal('tabindex 0')
    expect(focusableElements[6]).to.equal(Swal.getInput())
    expect(focusableElements[7]).to.equal(Swal.getConfirmButton())
    expect(focusableElements[8]).to.equal(Swal.getDenyButton())
    expect(focusableElements[9]).to.equal(Swal.getCancelButton())
  })
})

describe('getIcon()', () => {
  it('getIcon()', () => {
    Swal.fire({ icon: 'success' })
    expect(Swal.getIcon()).to.equal($('.swal2-success'))
  })

  it('getIconContent()', () => {
    Swal.fire({ icon: 'success', iconHtml: 'hey' })
    expect(Swal.getIcon()).to.equal($('.swal2-success'))
    expect(Swal.getIconContent()).to.equal($('.swal2-success .swal2-icon-content'))
    expect(Swal.getIconContent().innerHTML).to.equal('hey')
  })
})

describe('getInput()', () => {
  it('Swal.getInput() should return null when a popup is disposed', (done) => {
    SwalWithoutAnimation.fire({
      input: 'text',
      didClose: () => {
        setTimeout(() => {
          expect(Swal.getInput()).to.equal(null)
          done()
        }, TIMEOUT)
      },
    })
    Swal.close()
  })

  it('Swal.getInput() should be available in .then()', (done) => {
    SwalWithoutAnimation.fire({
      input: 'text',
    }).then(() => {
      expect(Swal.getInput()).to.not.equal(null)
      done()
    })
    Swal.close()
  })
})

describe('showLoading() and hideLoading()', () => {
  it('showLoading() and hideLoading()', () => {
    Swal.showLoading()
    expect(Swal.getActions().classList.contains('swal2-loading')).to.equal(true)

    Swal.hideLoading()
    expect(Swal.getActions().classList.contains('swal2-loading')).to.equal(false)

    Swal.fire({
      title: 'test loading state',
      showConfirmButton: false,
    })

    Swal.showLoading()
    expect(isVisible(Swal.getActions())).to.equal(true)
    expect(Swal.getActions().classList.contains('swal2-loading')).to.equal(true)

    Swal.hideLoading()
    expect(isVisible(Swal.getActions())).to.equal(false)
    expect(Swal.getActions().classList.contains('swal2-loading')).to.equal(false)
  })

  it('hideLoading()', () => {
    ensureClosed()
    Swal.hideLoading()
    expect(Swal.isVisible()).to.equal(false)
  })

  it('should open an empty popup with loader', () => {
    ensureClosed()
    Swal.showLoading()
    expect(Swal.isVisible()).to.equal(true)
    expect(Swal.getActions().classList.contains('swal2-loading')).to.equal(true)
    expect(isVisible($('.swal2-loader'))).to.equal(true)
    expect($('.swal2-loader').innerHTML).to.equal('')
  })

  it('showConfirmButton: false + showLoading()', (done) => {
    Swal.fire({
      showConfirmButton: false,
      loaderHtml: '<i>hi</i>',
      didOpen: () => {
        expect(isHidden(Swal.getActions())).to.equal(true)
        Swal.showLoading()
        expect(isVisible(Swal.getActions())).to.equal(true)
        expect(Swal.getActions().classList.contains('swal2-loading')).to.equal(true)
        expect(isVisible($('.swal2-loader'))).to.equal(true)
        expect($('.swal2-loader').innerHTML).to.equal('<i>hi</i>')
        expect(isHidden(Swal.getConfirmButton())).to.equal(true)
        expect(isHidden(Swal.getCancelButton())).to.equal(true)
        done()
      },
    })
  })
})

describe('getTimerLeft()', () => {
  it('should return time left', (done) => {
    Swal.fire({
      timer: 1000,
    })
    setTimeout(() => {
      const timerLeft = Swal.getTimerLeft()
      expect(timerLeft > 0).to.equal(true)
      expect(timerLeft < 1000).to.equal(true)
      done()
    }, 1)
  })

  it('should return undefined if popup does not have timer', () => {
    Swal.fire({
      timer: 1000,
    })
    Swal.fire('I do not have timer, I should reset timer')
    const timerLeft = Swal.getTimerLeft()
    expect(timerLeft).to.equal(undefined)
  })
})

describe('timer', () => {
  it('should increase timer', (done) => {
    SwalWithoutAnimation.fire({
      timer: 500,
    })
    expect(Swal.increaseTimer(400) > 0).to.equal(true)
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
    }, 700)
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(false)
      done()
    }, 1000)
  })

  it('should increase stopped timer', (done) => {
    SwalWithoutAnimation.fire({
      timer: 500,
    })
    const remainingTime = Swal.stopTimer()
    Swal.increaseTimer(10)
    setTimeout(() => {
      expect(Swal.getTimerLeft()).to.equal(remainingTime + 10)
      done()
    }, 100)
  })

  it('should resume timer', (done) => {
    SwalWithoutAnimation.fire({
      timer: 100,
    })
    Swal.stopTimer()
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      Swal.resumeTimer()
    }, 200)
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(false)
      done()
    }, 700)
  })

  it('should not fail when called twice', (done) => {
    SwalWithoutAnimation.fire({
      timer: 500,
    })
    Swal.resumeTimer()
    Swal.resumeTimer()
    Swal.stopTimer()
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      done()
    }, 1000)
  })

  it('should stop timer', (done) => {
    SwalWithoutAnimation.fire({
      timer: 500,
    })
    setTimeout(() => {
      expect(Swal.stopTimer() > 0).to.equal(true)
    }, 50)
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      done()
    }, 750)
  })

  it('should not fail when called twice', (done) => {
    SwalWithoutAnimation.fire({
      timer: 500,
    })
    const remainingTime = Swal.stopTimer()
    setTimeout(() => {
      expect(Swal.stopTimer()).to.equal(remainingTime)
      done()
    }, 100)
  })

  it('toggleTimer() method', (done) => {
    SwalWithoutAnimation.fire({
      timer: 500,
    })
    Swal.toggleTimer()
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      Swal.toggleTimer()
    }, 700)
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(false)
      done()
    }, 2000)
  })

  it('getTimerProgressBar() method', () => {
    SwalWithoutAnimation.fire({
      timer: 500,
      timerProgressBar: true,
    })
    expect(Swal.getTimerProgressBar()).to.equal($('.swal2-timer-progress-bar'))
  })

  it('isTimerRunning() method', (done) => {
    SwalWithoutAnimation.fire({
      timer: 200,
    })
    setTimeout(() => {
      expect(Swal.isTimerRunning()).to.equal(true)
      Swal.stopTimer()
      expect(!Swal.isTimerRunning()).to.equal(true)
      done()
    }, 100)
  })
})

describe('timerProgressBar', () => {
  it('should show timer progress bar', () => {
    SwalWithoutAnimation.fire({
      timer: 10,
      timerProgressBar: true,
    })

    const progressBar = document.querySelector('.swal2-timer-progress-bar')
    expect(isVisible(progressBar)).to.equal(true)
  })

  it('should stop the animation of timer progress bar when timer is stopped', (done) => {
    SwalWithoutAnimation.fire({
      timer: 100,
      timerProgressBar: true,
    })
    Swal.stopTimer()
    setTimeout(() => {
      expect(Swal.getTimerProgressBar().style.transition).to.equal('')
      done()
    }, 20)
  })

  it('should stop the animation of timer progress bar when timer is stopped in didOpen', (done) => {
    SwalWithoutAnimation.fire({
      timer: 100,
      timerProgressBar: true,
      didOpen: Swal.stopTimer,
    })
    setTimeout(() => {
      expect(Swal.getTimerProgressBar().style.transition).to.equal('')
      done()
    }, 20)
  })

  it('should not animate timer progress bar when stopped timer is increased', (done) => {
    SwalWithoutAnimation.fire({
      timer: 100,
      timerProgressBar: true,
    })
    Swal.stopTimer()
    Swal.increaseTimer(100)
    setTimeout(() => {
      expect(Swal.isTimerRunning()).to.equal(false)
      expect(Swal.getTimerProgressBar().style.transition).to.equal('')
      done()
    }, 20)
  })
})

describe('global events and listeners', () => {
  it('should attach event handlers with .on()', (done) => {
    const spyDidRender = cy.spy()
    const spyWillOpen = cy.spy()
    const spyDidOpen = cy.spy()
    const spyWillClose = cy.spy()
    const spyDidClose = cy.spy()
    const spyDidDestroy = cy.spy()
    Swal.on('didRender', spyDidRender)
    Swal.on('willOpen', spyWillOpen)
    Swal.on('didOpen', spyDidOpen)
    Swal.on('willClose', spyWillClose)
    Swal.on('didClose', spyDidClose)
    Swal.on('didDestroy', spyDidDestroy)
    let popup
    SwalWithoutAnimation.fire({
      didOpen: () => {
        popup = Swal.getPopup()
        expect(spyDidRender).to.be.calledWith(popup)
        expect(spyWillOpen).to.be.calledWith(popup)
        expect(spyDidOpen).to.be.calledWith(popup)
        Swal.clickConfirm()
      },
      didClose: () => {
        expect(spyWillClose).to.be.calledWith()
      },
      didDestroy: () => {
        setTimeout(() => {
          expect(spyDidClose).to.be.calledWith()
          expect(spyDidDestroy).to.be.calledWith()
          done()
        })
      },
    })
  })

  it('should attach multiple handler for the same event', (done) => {
    const spyWillOpen1 = cy.spy()
    const spyWillOpen2 = cy.spy()

    Swal.on('willOpen', spyWillOpen1)
    Swal.on('willOpen', spyWillOpen2)

    SwalWithoutAnimation.fire({
      didOpen: () => {
        expect(spyWillOpen1.called).to.equal(true)
        expect(spyWillOpen2.called).to.equal(true)
        done()
      },
    })
  })

  it('should handle exeptions from handlers properly', (done) => {
    const spyDidOpen = cy.spy()
    const spyConsoleError = cy.spy(console, 'error')

    Swal.on('willOpen', () => {
      throw new Error('error from willOpen')
    })
    Swal.on('didOpen', spyDidOpen)

    SwalWithoutAnimation.fire({
      didOpen: () => {
        expect(spyConsoleError.calledOnce).to.equal(true)
        const calls = spyConsoleError.getCalls()
        expect(calls[0].args[0].toString()).to.equal('Error: error from willOpen')
        expect(spyDidOpen.called).to.equal(true)
        done()
      },
    })
  })

  it('should call handlers added with .once()', (done) => {
    const spyDidRender = cy.spy()
    const spyWillOpen = cy.spy()
    const spyDidOpen = cy.spy()
    const spyWillClose = cy.spy()
    const spyDidClose = cy.spy()
    const spyDidDestroy = cy.spy()
    Swal.once('didRender', spyDidRender)
    Swal.once('willOpen', spyWillOpen)
    Swal.once('didOpen', spyDidOpen)
    Swal.once('willClose', spyWillClose)
    Swal.once('didClose', spyDidClose)
    Swal.once('didDestroy', spyDidDestroy)
    let popup
    SwalWithoutAnimation.fire({
      title: 'first swal',
      willOpen: () => {
        popup = Swal.getPopup()
      },
    }).then(() => {
      SwalWithoutAnimation.fire({
        title: 'second swal',
        didOpen: () => {
          expect(spyDidRender).to.be.calledOnceWith(popup)
          expect(spyWillOpen).to.be.calledOnceWith(popup)
          expect(spyDidOpen).to.be.calledOnceWith(popup)
          Swal.clickConfirm()
        },
        didClose: () => {
          expect(spyWillClose).to.be.calledOnceWith()
        },
        didDestroy: () => {
          setTimeout(() => {
            expect(spyDidClose).to.be.calledOnceWith()
            expect(spyDidDestroy).to.be.calledOnceWith()
            done()
          })
        },
      })
    })
    Swal.clickConfirm()
  })

  it('should call the next handler when a .once() handler removes itself', (done) => {
    const spyOnce = cy.spy()
    const spyOn = cy.spy()

    Swal.once('willOpen', spyOnce)
    Swal.on('willOpen', spyOn)

    SwalWithoutAnimation.fire({
      didOpen: () => {
        expect(spyOnce.calledOnce).to.equal(true)
        expect(spyOn.calledOnce).to.equal(true)
        done()
      },
    })
  })

  it('should unset all handlers for all events .off()', (done) => {
    const spyWillOpen = cy.spy()
    const spyDidOpen = cy.spy()
    Swal.on('willOpen', spyWillOpen)
    Swal.on('didOpen', spyDidOpen)
    Swal.off()

    SwalWithoutAnimation.fire({
      didOpen: () => {
        expect(spyWillOpen.called).to.equal(false)
        expect(spyDidOpen.called).to.equal(false)
        done()
      },
    })
  })

  it('should unset all handlers for a specifi event .off(eventName)', (done) => {
    const spyWillOpen = cy.spy()
    const spyDidOpen = cy.spy()
    Swal.on('willOpen', spyWillOpen)
    Swal.on('didOpen', spyDidOpen)
    Swal.off('willOpen')

    SwalWithoutAnimation.fire({
      didOpen: () => {
        expect(spyWillOpen.called).to.equal(false)
        expect(spyDidOpen.called).to.equal(true)
        done()
      },
    })
  })

  it('should unset a handler added with .once() .off(eventName, eventHandler)', (done) => {
    const spyOnce = cy.spy()
    const spyOn = cy.spy()

    Swal.once('willOpen', spyOnce)
    Swal.on('willOpen', spyOn)
    Swal.off('willOpen', spyOnce)

    SwalWithoutAnimation.fire({
      didOpen: () => {
        expect(spyOnce.called).to.equal(false)
        expect(spyOn.calledOnce).to.equal(true)
        done()
      },
    })
  })

  it('should unset a handler added with both .once() and .on() .off(eventName, eventHandler)', (done) => {
    const spy = cy.spy()

    Swal.once('willOpen', spy)
    Swal.on('willOpen', spy)
    Swal.off('willOpen', spy)

    SwalWithoutAnimation.fire({
      didOpen: () => {
        expect(spy.called).to.equal(false)
        done()
      },
    })
  })

  it('should unset a specific handler for a specifi event .off(eventName, eventHandler)', (done) => {
    const spyWillOpen1 = cy.spy()
    const spyWillOpen2 = cy.spy()

    Swal.on('willOpen', spyWillOpen1)
    Swal.on('willOpen', spyWillOpen2)
    Swal.off('willOpen', spyWillOpen1)

    SwalWithoutAnimation.fire({
      didOpen: () => {
        expect(spyWillOpen1.called).to.equal(false)
        expect(spyWillOpen2.called).to.equal(true)
        done()
      },
    })
  })
})

describe('theme', () => {
  it('should use light theme by default', () => {
    SwalWithoutAnimation.fire()
    const computedPopupStyle = window.getComputedStyle(Swal.getPopup())
    expect(computedPopupStyle.backgroundColor).to.equal('rgb(255, 255, 255)')
  })

  it('should show dark theme', () => {
    SwalWithoutAnimation.fire({ theme: 'dark' })
    const computedPopupStyle = window.getComputedStyle(Swal.getPopup())
    expect(computedPopupStyle.backgroundColor).to.equal('rgb(25, 25, 26)')
  })

  it('should show auto theme', () => {
    SwalWithoutAnimation.fire({ theme: 'auto' })
    const computedPopupStyle = window.getComputedStyle(Swal.getPopup())
    if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      expect(computedPopupStyle.backgroundColor).to.equal('rgb(255, 255, 255)')
    } else {
      expect(computedPopupStyle.backgroundColor).to.equal('rgb(25, 25, 26)')
    }
  })

  it('should throw a warning when theme param is invalid', () => {
    const spy = cy.spy(console, 'warn')
    SwalWithoutAnimation.fire({
      theme: 'foo',
    })
    expect(spy.calledWith(`SweetAlert2: Invalid theme "foo"`)).to.equal(true)
  })
})

describe('update()', () => {
  it('all updatableParams are valid', () => {
    expect(updatableParams.length).not.to.equal(0)
    updatableParams.forEach((updatableParam) => {
      if (!(updatableParam in defaultParams)) {
        throw new Error(`Invalid updatable param: ${updatableParam}`)
      }
    })
  })

  it('update() method', () => {
    SwalWithoutAnimation.fire({
      icon: 'success',
      input: 'text',
      showConfirmButton: false,
      imageUrl: '/assets/swal2-logo.png',
      preConfirm: () => console.log('1'),
    })

    Swal.update({
      background: 'green',
      title: 'New title',
      html: 'New content',
      icon: 'success',
      iconColor: 'blue',
      showConfirmButton: true,
      showDenyButton: true,
      showCancelButton: true,
      denyButtonText: 'New deny button text',
      cancelButtonText: 'New cancel button text',
      imageUrl: '/assets/swal2-logo.png',
      showCloseButton: true,
      preConfirm: () => console.log('2'),
    })

    expect(window.getComputedStyle(Swal.getPopup()).backgroundColor).to.equal('rgb(0, 128, 0)')

    expect(Swal.getTitle().textContent).to.equal('New title')
    expect(Swal.getHtmlContainer().textContent).to.equal('New content')

    expect(isVisible(Swal.getIcon())).to.equal(true)
    expect(Swal.getIcon()).to.equal($('.swal2-success'))
    expect(Swal.getIcon().style.color).to.equal('blue')
    expect(Swal.getIcon().style.borderColor).to.equal('blue')

    expect(isVisible(Swal.getImage())).to.equal(true)
    expect(Swal.getImage().src.indexOf('/assets/swal2-logo.png') > 0).to.equal(true)

    expect(isVisible(Swal.getConfirmButton())).to.equal(true)
    expect(isVisible(Swal.getCancelButton())).to.equal(true)
    expect(isVisible(Swal.getDenyButton())).to.equal(true)
    expect(Swal.getCancelButton().textContent).to.equal('New cancel button text')
    expect(Swal.getDenyButton().textContent).to.equal('New deny button text')

    expect(isVisible(Swal.getCloseButton())).to.equal(true)

    setTimeout(() => {
      const spy = cy.spy(console, 'warn')
      Swal.clickConfirm()
      expect(spy.calledWith('1')).to.equal(false)
      expect(spy.calledWith('2')).to.equal(true)
    })
  })

  it('should replace the title, content and footer with HTMLElements', () => {
    const createElement = (text) => {
      const element = document.createElement('b')
      element.textContent = text
      return element
    }
    SwalWithoutAnimation.fire({ title: 'Old title', html: 'Old content', footer: createElement('Old footer') })
    Swal.update({
      title: createElement('New title'),
      html: createElement('New content'),
      footer: createElement('New footer'),
    })
    expect(Swal.getTitle().innerHTML).to.equal('<b>New title</b>')
    expect(Swal.getHtmlContainer().innerHTML).to.equal('<b>New content</b>')
    expect(Swal.getFooter().innerHTML).to.equal('<b>New footer</b>')
  })

  it('update customClass', () => {
    SwalWithoutAnimation.fire({
      icon: 'success',
      imageUrl: '/assets/swal2-logo.png',
      input: 'text',
    })

    Swal.update({
      customClass: {
        container: 'container-class',
        popup: 'popup-class',
        title: 'title-class',
        closeButton: 'close-button-class',
        icon: 'icon-class',
        image: 'image-class',
        htmlContainer: 'html-container-class',
        input: 'input-class',
        actions: 'actions-class',
        confirmButton: 'confirm-button-class',
        denyButton: 'deny-button-class',
        cancelButton: 'cancel-button-class',
        footer: 'footer-class',
      },
    })

    // new custom classnames should be added, and the previous custom classnames should be removed
    Swal.update({
      customClass: {
        container: 'container-class-NEW',
        popup: 'popup-class-NEW',
        title: 'title-class-NEW',
        closeButton: 'close-button-class-NEW',
        icon: 'icon-class-NEW',
        image: 'image-class-NEW',
        htmlContainer: 'html-container-class-NEW',
        input: 'input-class-NEW',
        actions: 'actions-class-NEW',
        confirmButton: 'confirm-button-class-NEW',
        denyButton: 'deny-button-class-NEW',
        cancelButton: 'cancel-button-class-NEW',
        footer: 'footer-class-NEW',
      },
    })

    expect(Swal.getContainer().classList.contains('container-class')).to.equal(false)
    expect(Swal.getPopup().classList.contains('popup-class')).to.equal(false)
    expect(Swal.getTitle().classList.contains('title-class')).to.equal(false)
    expect(Swal.getCloseButton().classList.contains('close-button-class')).to.equal(false)
    expect(Swal.getIcon().classList.contains('icon-class')).to.equal(false)
    expect(Swal.getImage().classList.contains('image-class')).to.equal(false)
    expect(Swal.getHtmlContainer().classList.contains('html-container-class')).to.equal(false)
    expect(Swal.getInput().classList.contains('input-class')).to.equal(false)
    expect(Swal.getActions().classList.contains('actions-class')).to.equal(false)
    expect(Swal.getConfirmButton().classList.contains('confirm-button-class')).to.equal(false)
    expect(Swal.getDenyButton().classList.contains('deny-button-class')).to.equal(false)
    expect(Swal.getCancelButton().classList.contains('cancel-button-class')).to.equal(false)
    expect(Swal.getFooter().classList.contains('footer-class')).to.equal(false)

    expect(Swal.getContainer().classList.contains('container-class-NEW')).to.equal(true)
    expect(Swal.getPopup().classList.contains('popup-class-NEW')).to.equal(true)
    expect(Swal.getTitle().classList.contains('title-class-NEW')).to.equal(true)
    expect(Swal.getCloseButton().classList.contains('close-button-class-NEW')).to.equal(true)
    expect(Swal.getIcon().classList.contains('icon-class-NEW')).to.equal(true)
    expect(Swal.getImage().classList.contains('image-class-NEW')).to.equal(true)
    expect(Swal.getHtmlContainer().classList.contains('html-container-class-NEW')).to.equal(true)
    expect(Swal.getInput().classList.contains('input-class-NEW')).to.equal(true)
    expect(Swal.getActions().classList.contains('actions-class-NEW')).to.equal(true)
    expect(Swal.getConfirmButton().classList.contains('confirm-button-class-NEW')).to.equal(true)
    expect(Swal.getDenyButton().classList.contains('deny-button-class-NEW')).to.equal(true)
    expect(Swal.getCancelButton().classList.contains('cancel-button-class-NEW')).to.equal(true)
    expect(Swal.getFooter().classList.contains('footer-class-NEW')).to.equal(true)
  })

  it('isUpdatableParameter() method', () => {
    expect(Swal.isUpdatableParameter('title')).to.equal(true)
    expect(Swal.isUpdatableParameter('willOpen')).to.equal(false)
  })

  it("should update instance's params", () => {
    const swal = Swal.fire({ icon: 'error' })
    expect(swal.params.icon).to.equal('error')
    swal.update({ icon: 'warning' })
    expect(swal.params.icon).to.equal('warning')
  })

  it('update allowOutsideClick', () => {
    SwalWithoutAnimation.fire()
    Swal.update({ allowOutsideClick: false })
    Swal.getContainer().click()
    expect(Swal.isVisible()).to.equal(true)
    Swal.update({ allowOutsideClick: true })
    Swal.getContainer().click()
    expect(Swal.isVisible()).to.equal(false)
  })

  it('update allowEscapeKey', () => {
    SwalWithoutAnimation.fire()
    Swal.update({ allowEscapeKey: false })
    triggerKeydownEvent(Swal.getPopup(), 'Escape')
    expect(Swal.isVisible()).to.equal(true)
    Swal.update({ allowEscapeKey: true })
    triggerKeydownEvent(Swal.getPopup(), 'Escape')
    expect(Swal.isVisible()).to.equal(false)
  })

  it('should not affect input', () => {
    Swal.fire({
      input: 'select',
      inputOptions: {
        uno: 'uno',
        dos: 'dos',
        tres: 'tres',
      },
    })
    Swal.getInput().value = 'dos'
    Swal.update({ html: 'hi' })
    expect(Swal.getInput().value).to.equal('dos')
  })

  it('should keep the input placeholder', () => {
    SwalWithoutAnimation.fire({ input: 'text', inputPlaceholder: 'Your name' })
    Swal.update({ html: 'hi' })
    expect(Swal.getInput().placeholder).to.equal('Your name')
  })

  it('should keep the value of the range input', () => {
    SwalWithoutAnimation.fire({ input: 'range', inputAttributes: { min: 0, max: 1000 }, inputValue: 500 })
    Swal.getInput().value = 700
    Swal.update({ html: 'hi' })
    expect(Swal.getInput().value).to.equal('700')
  })

  it('should keep the radio inputs in one group', () => {
    SwalWithoutAnimation.fire({ input: 'radio', inputOptions: { uno: 'uno', dos: 'dos' } })
    const radios = Swal.getPopup().querySelectorAll('.swal2-radio input')
    radios[0].checked = true
    Swal.update({ html: 'hi' })
    radios[1].checked = true
    expect(radios[0].checked).to.equal(false)
    expect(Swal.getInput().value).to.equal('dos')
  })

  it('should not leave the input marked as invalid when hiding the validation message', () => {
    SwalWithoutAnimation.fire({ input: 'text' })
    Swal.showValidationMessage('validation message')
    Swal.update({ html: 'hi' })
    expect(isHidden(Swal.getValidationMessage())).to.equal(true)
    expect(Swal.getInput().getAttribute('aria-invalid')).to.equal(null)
    expect(Swal.getInput().getAttribute('aria-describedby')).to.equal(null)
    expect(Swal.getInput().classList.contains('swal2-inputerror')).to.equal(false)
  })

  it('should restore only aria-describedby from inputAttributes when hiding the validation message', () => {
    SwalWithoutAnimation.fire({
      input: 'text',
      inputAttributes: { 'aria-invalid': 'false', 'aria-describedby': 'hint' },
    })
    Swal.showValidationMessage('validation message')
    expect(Swal.getInput().getAttribute('aria-describedby')).to.equal('swal2-validation-message')
    Swal.update({ html: 'hi' })
    expect(Swal.getInput().getAttribute('aria-invalid')).to.equal(null)
    expect(Swal.getInput().getAttribute('aria-describedby')).to.equal('hint')
  })

  it('should remove aria-invalid set in inputAttributes when the user changes the value', () => {
    SwalWithoutAnimation.fire({ input: 'text', inputAttributes: { 'aria-invalid': 'true' } })
    expect(Swal.getInput().getAttribute('aria-invalid')).to.equal('true')
    Swal.getInput().value = 'new value'
    Swal.getInput().dispatchEvent(new Event('input'))
    expect(Swal.getInput().getAttribute('aria-invalid')).to.equal(null)
  })

  it('should keep aria-invalid set in inputAttributes when there is no validation message', () => {
    SwalWithoutAnimation.fire({ input: 'text', inputAttributes: { 'aria-invalid': 'true' } })
    Swal.update({ title: 'New title' })
    expect(Swal.getInput().getAttribute('aria-invalid')).to.equal('true')
  })

  it('should not leave the input marked as invalid when called in willOpen', () => {
    SwalWithoutAnimation.fire({
      input: 'text',
      willOpen: () => {
        Swal.showValidationMessage('validation message')
        Swal.update({ html: 'hi' })
      },
    })
    expect(isHidden(Swal.getValidationMessage())).to.equal(true)
    expect(Swal.getInput().getAttribute('aria-invalid')).to.equal(null)
    expect(Swal.getInput().getAttribute('aria-describedby')).to.equal(null)
    expect(Swal.getInput().classList.contains('swal2-inputerror')).to.equal(false)
  })

  it('should not affect showClass', (done) => {
    Swal.fire({
      icon: 'success',
      didOpen: () => {
        Swal.update({})
        expect(Swal.getContainer().classList.contains('swal2-backdrop-show')).to.equal(true)
        expect(Swal.getPopup().classList.contains('swal2-show')).to.equal(true)
        expect(Swal.getIcon().classList.contains('swal2-icon-show')).to.equal(true)
        done()
      },
    })
  })

  it('should not re-render the same success icon', (done) => {
    SwalWithoutAnimation.fire({
      icon: 'success',
      didOpen: () => {
        const oldIcon = Swal.getIcon().querySelector('.swal2-success-ring')
        Swal.update({})
        const newIcon = Swal.getIcon().querySelector('.swal2-success-ring')
        expect(newIcon).to.equal(oldIcon)
        done()
      },
    })
  })

  it('should not re-render the same error icon', (done) => {
    SwalWithoutAnimation.fire({
      icon: 'success',
      didOpen: () => {
        const oldIcon = Swal.getIcon().querySelector('.swal2-x-mark')
        Swal.update({})
        const newIcon = Swal.getIcon().querySelector('.swal2-x-mark')
        expect(newIcon).to.equal(oldIcon)
        done()
      },
    })
  })

  it('should not re-render the same info icon', (done) => {
    SwalWithoutAnimation.fire({
      icon: 'info',
      didOpen: () => {
        const oldIcon = Swal.getIcon().querySelector('.swal2-icon-content')
        Swal.update({})
        const newIcon = Swal.getIcon().querySelector('.swal2-icon-content')
        expect(newIcon).to.equal(oldIcon)
        done()
      },
    })
  })

  it('should not re-render the same icon with a custom content', (done) => {
    SwalWithoutAnimation.fire({
      icon: 'success',
      iconHtml: '<span>custom content</span>',
      didOpen: () => {
        const oldIcon = Swal.getIcon().querySelector('.swal2-icon-content')
        Swal.update({})
        const newIcon = Swal.getIcon().querySelector('.swal2-icon-content')
        expect(newIcon).to.equal(oldIcon)
        done()
      },
    })
  })

  it('update() method should throw a warning when attempting to update the closing popup', (done) => {
    const spy = cy.spy(console, 'warn')
    Swal.fire().then(() => {
      Swal.update()
      expect(
        spy.calledWith(
          `SweetAlert2: You're trying to update the closed or closing popup, that won't work. Use the update() method in preConfirm parameter or show a new popup.`
        )
      ).to.equal(true)
      done()
    })
    Swal.clickConfirm()
  })

  it('update() method should throw a warning about invalid new params', () => {
    const spy = cy.spy(console, 'warn')
    SwalWithoutAnimation.fire()
    Swal.update({ theme: 'foo' })
    expect(spy.calledWith(`SweetAlert2: Invalid theme "foo"`)).to.equal(true)
  })
})

describe('Miscellaneous tests', function () {
  it('version is correct semver', () => {
    expect(!!Swal.version.match(/\d+\.\d+\.\d+/)).to.equal(true)
  })

  it('modal shows up', () => {
    Swal.fire('Hello world!')
    expect(Swal.isVisible()).to.equal(true)
  })

  it('the icon is shown', () => {
    Swal.fire('', '', 'success')
    expect(Swal.getIcon().classList.contains('swal2-success')).to.equal(true)
  })

  it('should throw console warning about invalid params', () => {
    const spy = cy.spy(console, 'warn')
    Swal.fire({ invalidParam: 'oops' })
    expect(spy.calledWith('SweetAlert2: Unknown parameter "invalidParam"')).to.equal(true)
  })

  it('should throw console error about unexpected params', () => {
    const spy = cy.spy(console, 'error')
    Swal.fire('Hello world!', { icon: 'success' })
    expect(spy.calledWith('SweetAlert2: Unexpected type of html! Expected "string" or "Element", got object')).to.equal(
      true
    )
  })

  it('should not throw console error about undefined params and treat them as empty strings', () => {
    const spy = cy.spy(console, 'error')
    Swal.fire(undefined, 'Hello world!', undefined)
    expect(spy.notCalled).to.equal(true)
  })

  it('should accept Elements as shorhand params', () => {
    const title = document.createElement('strong')
    title.innerHTML = 'title'
    const content = document.createElement('a')
    content.innerHTML = 'content'
    Swal.fire(title, content, 'success')
    expect(Swal.getTitle().innerHTML).to.equal('<strong>title</strong>')
    expect(Swal.getHtmlContainer().innerHTML).to.equal('<a>content</a>')
  })

  it('should show the popup with OK button in case of empty object passed as an argument', () => {
    Swal.fire({})
    expect(isVisible(Swal.getConfirmButton())).to.equal(true)
    expect(isHidden(Swal.getDenyButton())).to.equal(true)
    expect(isHidden(Swal.getCancelButton())).to.equal(true)
    expect(Swal.getTitle().textContent).to.equal('')
    expect(Swal.getHtmlContainer().textContent).to.equal('')
    expect(isHidden(Swal.getFooter())).to.equal(true)
  })

  it('should show and hide title, content and footer when dynamically update their innerHTML', (done) => {
    Swal.fire({})
    expect(isHidden(Swal.getTitle())).to.equal(true)
    expect(isHidden(Swal.getHtmlContainer())).to.equal(true)
    expect(isHidden(Swal.getFooter())).to.equal(true)
    Swal.getTitle().textContent = 'title'
    Swal.getHtmlContainer().textContent = 'content'
    Swal.getFooter().textContent = 'footer'
    setTimeout(() => {
      expect(isVisible(Swal.getTitle())).to.equal(true)
      expect(isVisible(Swal.getHtmlContainer())).to.equal(true)
      expect(isVisible(Swal.getFooter())).to.equal(true)
      done()
    })
  })

  it('modal width', () => {
    Swal.fire({ width: 300 })
    expect(Swal.getPopup().style.width).to.equal('300px')

    Swal.fire({ width: '400px' })
    expect(Swal.getPopup().style.width).to.equal('400px')

    Swal.fire({ width: '500' })
    expect(Swal.getPopup().style.width).to.equal('500px')

    Swal.fire({ width: '90%' })
    expect(Swal.getPopup().style.width).to.equal('90%')
  })

  it('heightAuto', () => {
    Swal.fire('I should set .swal2-height-auto class to html and body')
    expect(document.documentElement.classList.contains('swal2-height-auto')).to.equal(true)

    Swal.fire({
      title: 'I am modeless and should not set .swal2-height-auto',
      backdrop: false,
    })
    expect(document.documentElement.classList.contains('swal2-height-auto')).to.equal(true)

    Swal.fire({
      title: 'I am toast and should not set .swal2-height-auto',
      toast: true,
    })
    expect(document.documentElement.classList.contains('swal2-height-auto')).to.equal(true)
  })

  it('getters', () => {
    Swal.fire('Title', 'Content')
    expect(Swal.getTitle().innerText).to.equal('Title')
    expect(Swal.getHtmlContainer().innerText.trim()).to.equal('Content')

    Swal.fire({
      showCancelButton: true,
      showDenyButton: true,
      imageUrl: '/assets/swal2-logo.png',
      confirmButtonText: 'Confirm button',
      confirmButtonAriaLabel: 'Confirm button aria-label',
      denyButtonText: 'Deny button',
      denyButtonAriaLabel: 'Deny button aria-label',
      cancelButtonText: 'Cancel button',
      cancelButtonAriaLabel: 'Cancel button aria-label',
      footer: '<b>Footer</b>',
    })
    expect(Swal.getImage().src.includes('/assets/swal2-logo.png')).to.equal(true)
    expect(Swal.getActions().textContent).to.equal('Confirm buttonDeny buttonCancel button')
    expect(Swal.getConfirmButton().innerText).to.equal('Confirm button')
    expect(Swal.getDenyButton().innerText).to.equal('Deny button')
    expect(Swal.getCancelButton().innerText).to.equal('Cancel button')
    expect(Swal.getConfirmButton().getAttribute('aria-label')).to.equal('Confirm button aria-label')
    expect(Swal.getDenyButton().getAttribute('aria-label')).to.equal('Deny button aria-label')
    expect(Swal.getCancelButton().getAttribute('aria-label')).to.equal('Cancel button aria-label')
    expect(Swal.getFooter().innerHTML).to.equal('<b>Footer</b>')

    Swal.fire({ input: 'text' })
    Swal.getInput().value = 'input text'
    expect(Swal.getInput().value).to.equal('input text')

    Swal.fire({
      input: 'radio',
      inputOptions: {
        one: 'one',
        two: 'two',
      },
    })
    $('.swal2-radio input[value="two"]').setAttribute('checked', true)
    expect(Swal.getInput().value).to.equal('two')
  })

  it('content/title is set (html)', () => {
    Swal.fire({
      title: '<strong>Strong</strong>, <em>Emphasis</em>',
      html: '<style>p { font-size: 10px; }</style><p>Paragraph</p><img /><button style="width:10px"></button>',
    })

    expect(Swal.getTitle().querySelectorAll('strong, em').length).to.equal(2)
    expect(Swal.getHtmlContainer().querySelectorAll('style, p, img, button').length).to.equal(4)
    expect(Swal.getHtmlContainer().querySelector('button').style.width).to.equal('10px')
    expect(window.getComputedStyle(Swal.getHtmlContainer().querySelector('p')).fontSize).to.equal('10px')
  })

  it('content/title is set (text)', () => {
    Swal.fire({
      titleText: '<strong>Strong</strong>, <em>Emphasis</em>',
      text: '<p>Paragraph</p><img /><button></button>',
    })

    expect(Swal.getTitle().innerHTML, '&lt;strong&gt;Strong&lt;/strong&gt;).to.equal(&lt;em&gt;Emphasis&lt;/em&gt;')
    expect(Swal.getHtmlContainer().innerHTML).to.equal(
      '&lt;p&gt;Paragraph&lt;/p&gt;&lt;img /&gt;&lt;button&gt;&lt;/button&gt;'
    )
    expect(Swal.getTitle().querySelectorAll('strong, em').length).to.equal(0)
    expect(Swal.getHtmlContainer().querySelectorAll('p, img, button').length).to.equal(0)
  })

  it('JS element as html param', () => {
    const p = document.createElement('p')
    p.textContent = 'js element'
    Swal.fire({
      html: p,
    })
    expect(Swal.getHtmlContainer().innerHTML).to.equal('<p>js element</p>')
  })

  it('disable/enable buttons', () => {
    Swal.fire('test disable/enable buttons')

    Swal.disableButtons()
    expect(Swal.getConfirmButton().disabled).to.equal(true)
    expect(Swal.getDenyButton().disabled).to.equal(true)
    expect(Swal.getCancelButton().disabled).to.equal(true)

    Swal.enableButtons()
    expect(Swal.getConfirmButton().disabled).to.equal(false)
    expect(Swal.getDenyButton().disabled).to.equal(false)
    expect(Swal.getCancelButton().disabled).to.equal(false)
  })

  it('reversed buttons', () => {
    Swal.fire({
      text: 'Modal with reversed buttons',
      showCancelButton: true,
      showDenyButton: true,
      reverseButtons: true,
    })
    expect(Swal.getConfirmButton().previousSibling).to.equal(Swal.getDenyButton())
    expect(Swal.getDenyButton().previousSibling).to.equal(Swal.getCancelButton())

    Swal.fire('Modal with buttons')
    expect(Swal.getDenyButton().previousSibling).to.equal(Swal.getConfirmButton())
    expect(Swal.getCancelButton().previousSibling).to.equal(Swal.getDenyButton())
  })

  it('update reverseButtons', () => {
    SwalWithoutAnimation.fire({
      showCancelButton: true,
      showDenyButton: true,
      reverseButtons: true,
    })
    expect(Swal.getConfirmButton().previousSibling).to.equal(Swal.getDenyButton())
    expect(Swal.getDenyButton().previousSibling).to.equal(Swal.getCancelButton())

    Swal.update({ reverseButtons: false })
    expect(Swal.getDenyButton().previousSibling).to.equal(Swal.getConfirmButton())
    expect(Swal.getCancelButton().previousSibling).to.equal(Swal.getDenyButton())

    Swal.update({ reverseButtons: true })
    expect(Swal.getConfirmButton().previousSibling).to.equal(Swal.getDenyButton())
    expect(Swal.getDenyButton().previousSibling).to.equal(Swal.getCancelButton())
  })

  it('update reverseButtons in a toast', () => {
    SwalWithoutAnimation.fire({
      toast: true,
      showCancelButton: true,
      showDenyButton: true,
      reverseButtons: true,
    })
    expect(Swal.getConfirmButton().previousSibling).to.equal(Swal.getDenyButton())
    expect(Swal.getDenyButton().previousSibling).to.equal(Swal.getCancelButton())

    Swal.update({ reverseButtons: false })
    expect(Swal.getDenyButton().previousSibling).to.equal(Swal.getConfirmButton())
    expect(Swal.getCancelButton().previousSibling).to.equal(Swal.getDenyButton())
  })

  it('modal vertical offset', (done) => {
    // create a modal with dynamic-height content
    SwalWithoutAnimation.fire({
      imageUrl:
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNikAQAACIAHF/uBd8AAAAASUVORK5CYII=',
      title: 'Title',
      html: '<hr><div style="height: 50px"></div><p>Text content</p>',
      icon: 'warning',
      input: 'text',
    })

    // listen for image load
    Swal.getImage().addEventListener('load', () => {
      const box = Swal.getPopup().getBoundingClientRect()
      const delta = box.top - (box.bottom - box.height)
      // allow 1px difference, in case of uneven height
      expect(Math.abs(delta) <= 1).to.equal(true)
      done()
    })
  })

  it('didOpen', (done) => {
    // create a modal with an didOpen callback
    Swal.fire({
      title: 'didOpen test',
      didOpen: (modal) => {
        expect(Swal.getPopup()).to.equal(modal)
        done()
      },
    })
  })

  it('willOpen', (done) => {
    // create a modal with an willOpen callback
    Swal.fire({
      title: 'willOpen test',
      willOpen: (modal) => {
        expect(Swal.isVisible()).to.equal(false)
        expect(Swal.getPopup()).to.equal(modal)
      },
    })

    // check that willOpen calls properly
    const dynamicTitle = 'Set willOpen title'
    Swal.fire({
      title: 'willOpen test',
      willOpen: () => {
        Swal.getTitle().innerHTML = dynamicTitle
      },
      didOpen: () => {
        expect(Swal.getTitle().innerHTML).to.equal(dynamicTitle)
        done()
      },
    })
  })

  it('didRender', () => {
    const didRender = cy.spy()

    // create a modal with an didRender callback
    // the didRender hook should be called once here
    Swal.fire({
      title: 'didRender test',
      didRender,
    })

    expect(didRender.calledOnce).to.equal(true)

    // update the modal, causing a new render
    // the didRender hook should be called once again
    Swal.update({})

    expect(didRender.calledTwice).to.equal(true)

    // the modal element must always be passed to the didRender hook
    expect(didRender.alwaysCalledWithExactly(Swal.getPopup())).to.equal(true)
  })

  it('didClose', (done) => {
    let willCloseFinished = false

    // create a modal with an didClose callback
    Swal.fire({
      title: 'didClose test',
      willClose: () => {
        willCloseFinished = true
      },
      didClose: () => {
        expect(willCloseFinished).to.equal(true)
        expect(Swal.getContainer()).to.equal(null)
        done()
      },
    })

    Swal.getCloseButton().click()
  })

  it('didDestroy', (done) => {
    let firstPopupDestroyed = false
    Swal.fire({
      title: '1',
      didDestroy: () => {
        firstPopupDestroyed = true
      },
    })
    Swal.fire({
      title: '2',
      didDestroy: () => {
        done()
      },
    })
    expect(firstPopupDestroyed).to.equal(true)
    Swal.getConfirmButton().click()
  })

  it('willClose', (done) => {
    // create a modal with an willClose callback
    Swal.fire({
      title: 'willClose test',
      willClose: (_modal) => {
        expect(modal).to.equal(_modal)
        expect(Swal.getContainer()).to.equal($('.swal2-container'))
        done()
      },
    })

    const modal = Swal.getPopup()
    Swal.getCloseButton().click()
  })

  it('Swal.fire() in willClose', (done) => {
    Swal.fire({
      title: 'willClose test',
      willClose: () => {
        Swal.fire({
          text: 'WillClose',
          input: 'text',
          customClass: {
            input: 'on-close-swal',
          },
        })
      },
    }).then(() => {
      expect(Swal.isVisible()).to.equal(true)
      expect(Swal.getInput().classList.contains('on-close-swal')).to.equal(true)
      done()
    })

    Swal.clickConfirm()
  })

  it('esc key', (done) => {
    document.body.addEventListener('keydown', () => {
      throw new Error('Should not propagate keydown event to body!')
    })

    SwalWithoutAnimation.fire({
      title: 'Esc me',
      didOpen: () => triggerKeydownEvent(Swal.getPopup(), 'Escape'),
    }).then((result) => {
      expect(result).to.eql({
        dismiss: Swal.DismissReason.esc,
        isConfirmed: false,
        isDenied: false,
        isDismissed: true,
      })
      done()
    })
  })

  it('allowEscapeKey: false', () => {
    SwalWithoutAnimation.fire({
      allowEscapeKey: false,
    })
    const event1 = triggerKeydownEvent(Swal.getPopup(), 'Escape')
    expect(event1.defaultPrevented).to.equal(true)
    SwalWithoutAnimation.close()
    const event2 = triggerKeydownEvent(document.body, 'Escape')
    expect(event2.defaultPrevented).to.equal(false)
  })

  it('allowEscapeKey as a function', (done) => {
    let functionWasCalled = false

    SwalWithoutAnimation.fire({
      title: 'allowEscapeKey as a function',
      allowEscapeKey: () => {
        functionWasCalled = true
        return false
      },
      didOpen: () => {
        expect(functionWasCalled).to.equal(false)

        triggerKeydownEvent(Swal.getPopup(), 'Escape')

        setTimeout(() => {
          expect(functionWasCalled).to.equal(true)
          expect(Swal.isVisible()).to.equal(true)

          done()
        })
      },
    })
  })

  it('close button', (done) => {
    Swal.fire({
      title: 'Close button test',
      showCloseButton: true,
    }).then((result) => {
      expect(result).to.eql({
        dismiss: Swal.DismissReason.close,
        isConfirmed: false,
        isDenied: false,
        isDismissed: true,
      })
      done()
    })

    const closeButton = Swal.getCloseButton()
    expect(isVisible(closeButton)).to.equal(true)
    expect(closeButton.getAttribute('aria-label')).to.equal('Close this dialog')
    closeButton.click()
  })

  it('close button customization', () => {
    Swal.fire({
      title: 'Customized Close button test',
      showCloseButton: true,
      closeButtonHtml: 'c',
    })

    const closeButton = Swal.getCloseButton()
    expect(closeButton.innerHTML).to.equal('c')
  })

  it('cancel button', (done) => {
    Swal.fire({
      showCancelButton: true,
    }).then((result) => {
      expect(result).to.eql({
        dismiss: Swal.DismissReason.cancel,
        isConfirmed: false,
        isDenied: false,
        isDismissed: true,
      })
      done()
    })

    Swal.clickCancel()
  })

  it('deny button', (done) => {
    Swal.fire({
      showDenyButton: true,
    }).then((result) => {
      expect(result).to.eql({
        value: false,
        isConfirmed: false,
        isDenied: true,
        isDismissed: false,
      })
      done()
    })

    Swal.clickDeny()
  })

  it('timer', (done) => {
    SwalWithoutAnimation.fire({
      title: 'Timer test',
      timer: 10,
    }).then((result) => {
      expect(result).to.eql({
        dismiss: Swal.DismissReason.timer,
        isConfirmed: false,
        isDenied: false,
        isDismissed: true,
      })
      done()
    })
  })

  it('swal dismissed by another swal should resolve', (done) => {
    Swal.fire().then((result) => {
      expect(result).to.eql({
        isDismissed: true,
      })
      done()
    })
    Swal.fire()
  })

  it('swal dismissed by another swal should resolve even when another swal was called after clickConfirm()', (done) => {
    Swal.fire().then((result) => {
      expect(result).to.eql({
        value: true,
        isConfirmed: true,
        isDenied: false,
        isDismissed: false,
      })
      done()
    })
    Swal.clickConfirm()
    Swal.fire()
  })

  it('animation enabled', (done) => {
    Swal.fire({
      animation: true,
      didOpen: () => {
        setTimeout(() => {
          expect(Array.from(Swal.getPopup().classList)).to.contain('swal2-show')
          expect(Array.from(Swal.getContainer().classList)).not.to.contain('swal2-noanimation')
          done()
        }, SHOW_CLASS_TIMEOUT)
      },
    })
  })

  it('animation disabled', (done) => {
    Swal.fire({
      animation: false,
      didOpen: () => {
        setTimeout(() => {
          expect(Array.from(Swal.getPopup().classList)).not.to.contain('swal2-show')
          expect(Array.from(Swal.getContainer().classList)).to.contain('swal2-noanimation')
          done()
        }, SHOW_CLASS_TIMEOUT)
      },
    })
  })

  it('params validation', () => {
    expect(Swal.isValidParameter('title')).to.equal(true)
    expect(Swal.isValidParameter('foobar')).to.equal(false)
  })

  it('addition and removal of backdrop', () => {
    Swal.fire({ backdrop: false })
    expect(document.body.classList.contains('swal2-no-backdrop')).to.equal(true)
    expect(document.documentElement.classList.contains('swal2-no-backdrop')).to.equal(true)
    Swal.fire({ title: 'test' })
    expect(document.body.classList.contains('swal2-no-backdrop')).to.equal(false)
    expect(document.documentElement.classList.contains('swal2-no-backdrop')).to.equal(false)
  })

  it('footer', () => {
    Swal.fire({ title: 'Modal with footer', footer: 'I am footer' })
    expect(isVisible(Swal.getFooter())).to.equal(true)

    Swal.fire('Modal w/o footer')
    expect(isHidden(Swal.getFooter())).to.equal(true)
  })

  it('visual appearance', () => {
    SwalWithoutAnimation.fire({
      padding: '2em',
      background: 'red',
      confirmButtonColor: 'green',
      denyButtonColor: 'red',
      cancelButtonColor: 'blue',
    })

    expect(Swal.getPopup().style.padding).to.equal('2em')
    expect(window.getComputedStyle(Swal.getPopup()).backgroundColor).to.equal('rgb(255, 0, 0)')
    expect(window.getComputedStyle(Swal.getConfirmButton()).backgroundColor).to.equal('rgb(0, 128, 0)')
    expect(window.getComputedStyle(Swal.getDenyButton()).backgroundColor).to.equal('rgb(255, 0, 0)')
    expect(window.getComputedStyle(Swal.getCancelButton()).backgroundColor).to.equal('rgb(0, 0, 255)')
    expect(Swal.getConfirmButton().style.getPropertyValue('--swal2-action-button-focus-box-shadow')).to.equal(
      '0 0 0 3px rgba(0, 128, 0, 0.5)'
    )
    expect(Swal.getDenyButton().style.getPropertyValue('--swal2-action-button-focus-box-shadow')).to.equal(
      '0 0 0 3px rgba(255, 0, 0, 0.5)'
    )
    expect(Swal.getCancelButton().style.getPropertyValue('--swal2-action-button-focus-box-shadow')).to.equal(
      '0 0 0 3px rgba(0, 0, 255, 0.5)'
    )
  })

  it('null values', () => {
    const params = {}
    Object.keys(defaultParams).forEach((key) => {
      params[key] = null
    })
    Swal.fire(params)
    expect(Swal.isVisible()).to.equal(true)
  })

  it('backdrop accepts css background param', () => {
    Swal.fire({
      title: 'I have no backdrop',
      backdrop: false,
    })
    expect(Swal.getContainer().style.background).to.equal('')

    const backdrop = 'rgb(123, 123, 123)'
    Swal.fire({
      title: 'I have a custom backdrop',
      backdrop,
    })
    expect(Swal.getContainer().style.background.includes(backdrop)).to.equal(true)
  })

  it('Popup shows with swal2 classes used in html', (done) => {
    Swal.fire({
      html: '<span class="swal2-cancel"></span>',
    })
    setTimeout(() => {
      expect(Swal.getPopup().classList.contains('swal2-show')).to.equal(true)
      done()
    }, SHOW_CLASS_TIMEOUT)
  })
})

describe('JQuery', () => {
  it('jQuery elements as shorthand params', () => {
    Swal.fire(jQuery('<h1>jQuery title</h1>'), jQuery('<p>jQuery content</p>'))
    expect(Swal.getTitle().innerHTML).to.equal('<h1>jQuery title</h1>')
    expect(Swal.getHtmlContainer().innerHTML).to.equal('<p>jQuery content</p>')
  })

  it('jQuery elements as params', () => {
    Swal.fire({
      title: jQuery('<h1>jQuery title</h1>'),
      html: jQuery('<p>jQuery content</p>'),
      footer: jQuery('<footer>jQuery footer</footer>'),
    })
    expect(Swal.getTitle().innerHTML).to.equal('<h1>jQuery title</h1>')
    expect(Swal.getHtmlContainer().innerHTML).to.equal('<p>jQuery content</p>')
    expect(Swal.getFooter().innerHTML).to.equal('<footer>jQuery footer</footer>')
  })
})

describe('Outside click', () => {
  const simulateMouseEvent = (x, y, eventType) => {
    dispatchCustomEvent(document.elementFromPoint(x, y), eventType, { clientX: x, clientY: y })
  }

  it('backdrop click', (done) => {
    SwalWithoutAnimation.fire('Backdrop click').then((result) => {
      expect(result).to.eql({
        dismiss: Swal.DismissReason.backdrop,
        isConfirmed: false,
        isDenied: false,
        isDismissed: true,
      })
      done()
    })
    Swal.getContainer().click()
  })

  it('double backdrop click', (done) => {
    const didClose = cy.spy()
    Swal.fire({
      title: 'didClose should be triggered once',
      didClose,
    })
    Swal.getContainer().click()
    Swal.getContainer().click()
    setTimeout(() => {
      expect(didClose.calledOnce).to.equal(true)
      done()
    }, 500)
  })

  it('popup mousedown, backdrop mouseup', (done) => {
    Swal.fire('popup mousedown, backdrop mouseup')
    simulateMouseEvent(1, 1, 'mousedown')
    simulateMouseEvent(window.innerWidth / 2, window.innerHeight / 2, 'mouseup')
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      done()
    })
  })

  it('backdrop mousedown, popup mouseup', (done) => {
    SwalWithoutAnimation.fire('backdrop mousedown, popup mouseup')
    simulateMouseEvent(window.innerWidth / 2, window.innerHeight / 2, 'mousedown')
    simulateMouseEvent(1, 1, 'mouseup')
    setTimeout(() => {
      expect(Swal.isVisible()).to.equal(true)
      done()
    })
  })
})

describe('RTL', () => {
  afterEach(() => {
    document.body.removeAttribute('dir')
    document.body.style.direction = ''
  })

  it('container should have .swal2-rtl in case of <body dir="rtl">', () => {
    document.body.setAttribute('dir', 'rtl')
    SwalWithoutAnimation.fire('hi')
    expect(Swal.getContainer().classList.contains('swal2-rtl')).to.equal(true)
  })

  it('container should have .swal2-rtl in case of <body style="direction: rtl">', () => {
    document.body.style.direction = 'rtl'
    SwalWithoutAnimation.fire('hi')
    expect(Swal.getContainer().classList.contains('swal2-rtl')).to.equal(true)
  })

  it('container should have .swal2-rtl in case of <div dir="rtl">', () => {
    const targetDiv = document.createElement('div')
    document.body.appendChild(targetDiv)
    targetDiv.setAttribute('dir', 'rtl')
    SwalWithoutAnimation.fire({ target: targetDiv })
    expect(Swal.getContainer().classList.contains('swal2-rtl')).to.equal(true)
  })

  it('container should have .swal2-rtl in case of <div style="direction: rtl">', () => {
    const targetDiv = document.createElement('div')
    document.body.appendChild(targetDiv)
    targetDiv.style.direction = 'rtl'
    SwalWithoutAnimation.fire({ target: targetDiv })
    expect(Swal.getContainer().classList.contains('swal2-rtl')).to.equal(true)
  })

  it('should drag popup in the right direction when switching between RTL and LTR', () => {
    const getDraggedDistance = () => {
      SwalWithoutAnimation.fire({ title: 'Drag me!', draggable: true })
      const popup = Swal.getPopup()
      const { left, top } = popup.getBoundingClientRect()
      dispatchMouseEvent(popup, 'mousedown', { clientX: left, clientY: top })
      dispatchMouseEvent(document.body, 'mousemove', { clientX: left + 10, clientY: top })
      dispatchMouseEvent(popup, 'mouseup')
      return popup.getBoundingClientRect().left - left
    }

    document.body.setAttribute('dir', 'rtl')
    expect(getDraggedDistance()).to.equal(10)
    document.body.setAttribute('dir', 'ltr')
    expect(getDraggedDistance()).to.equal(10)
  })
})

describe('Inputs', () => {
  it('should throw console error about unexpected input type', () => {
    const spy = cy.spy(console, 'error')
    Swal.fire({ input: 'invalid-input-type' })
    expect(spy).to.be.calledWith(
      'SweetAlert2: Unexpected type of input! Expected month | week | time | datetime-local | date | search | url | tel | number | password | email | text | file | range | select | radio | checkbox | textarea, got "invalid-input-type"'
    )
  })

  it('input text', (done) => {
    const string = 'Live for yourself'
    Swal.fire({
      input: 'text',
    }).then((result) => {
      expect(result.value).to.equal(string)
      done()
    })

    Swal.getInput().value = string
    Swal.clickConfirm()
  })

  it('input textarea', (done) => {
    Swal.fire({
      input: 'textarea',
    }).then((result) => {
      expect(result.value).to.equal('hola!')
      done()
    })

    // Enter should not submit but put a newline to the textarea
    triggerKeydownEvent(Swal.getInput(), 'Enter')

    Swal.getInput().value = ' hola! '
    Swal.clickConfirm()
  })

  it('input textarea + inputAutoTrim: false', (done) => {
    Swal.fire({
      input: 'textarea',
      inputAutoTrim: false,
    }).then((result) => {
      expect(result.value).to.equal(' hola! ')
      done()
    })

    // Enter should not submit but put a newline to the textarea
    triggerKeydownEvent(Swal.getInput(), 'Enter')

    Swal.getInput().value = ' hola! '
    Swal.clickConfirm()
  })

  it('inputAutoFocus: true (default)', (done) => {
    Swal.fire({
      input: 'textarea',
    })
    setTimeout(() => {
      expect(document.activeElement).to.equal(Swal.getInput())
      done()
    })
  })

  it('inputAutoFocus: false', (done) => {
    Swal.fire({
      input: 'textarea',
      inputAutoFocus: false,
    })
    setTimeout(() => {
      expect(document.activeElement).to.equal(Swal.getConfirmButton())
      done()
    })
  })

  it('browser validation + browser validation message', (done) => {
    SwalWithoutAnimation.fire({ input: 'text', inputAttributes: { pattern: '[0-9]+' } })

    Swal.getInput().value = 'a'
    Swal.clickConfirm()
    setTimeout(() => {
      expect(isVisible(Swal.getValidationMessage())).to.equal(true)
      // Chrome: Please match the format requested.
      // Firefox: Please match the requested format.
      // Safari: Match the requested format.
      expect(Swal.getValidationMessage().textContent.indexOf('atch the') !== -1).to.equal(true)
      done()
    }, TIMEOUT)
  })

  it('input email + built-in email validation', (done) => {
    const invalidEmailAddress = 'blah-blah@zzz'
    const validEmailAddress = 'team+support+a.b@example.com'
    SwalWithoutAnimation.fire({ input: 'email' }).then((result) => {
      expect(result.value).to.equal(validEmailAddress)
      done()
    })

    Swal.getInput().value = invalidEmailAddress
    Swal.clickConfirm()
    setTimeout(() => {
      expect(isVisible(Swal.getValidationMessage())).to.equal(true)
      expect(Swal.getValidationMessage().textContent.indexOf('Invalid email address') !== -1).to.equal(true)

      Swal.getInput().value = validEmailAddress
      triggerKeydownEvent(Swal.getInput(), 'Enter')
    }, TIMEOUT)
  })

  it('input url + built-in url validation', (done) => {
    const invalidUrl = 'sweetalert2.github.io'
    const validUrl = 'https://sweetalert2.github.io/'
    SwalWithoutAnimation.fire({ input: 'url' }).then((result) => {
      expect(result.value).to.equal(validUrl)
      done()
    })
    Swal.getInput().value = invalidUrl
    Swal.clickConfirm()
    setTimeout(() => {
      expect(isVisible(Swal.getValidationMessage())).to.equal(true)
      expect(Swal.getValidationMessage().textContent.indexOf('Invalid URL') !== -1).to.equal(true)

      Swal.getInput().value = validUrl
      triggerKeydownEvent(Swal.getInput(), 'Enter')
    }, TIMEOUT)
  })

  it('input select', (done) => {
    const selected = 'dos'
    Swal.fire({
      input: 'select',
      inputOptions: { uno: 1, dos: 2 },
      inputPlaceholder: 'Choose a number',
    }).then((result) => {
      expect(result.value).to.equal(selected)
      done()
    })
    expect(Swal.getInput().value).to.equal('')
    const placeholderOption = Swal.getInput().querySelector('option')
    expect(placeholderOption.disabled).to.equal(true)
    expect(placeholderOption.selected).to.equal(true)
    expect(placeholderOption.textContent).to.equal('Choose a number')
    Swal.getInput().value = selected
    Swal.clickConfirm()
  })

  it('input select with optgroup and root options', (done) => {
    const selected = 'três ponto um'
    Swal.fire({
      input: 'select',
      inputOptions: { um: 1.0, dois: 2.0, três: { 'três ponto um': 3.1, 'três ponto dois': 3.2 } },
      inputPlaceholder: 'Choose an item',
    }).then((result) => {
      expect(result.value).to.equal(selected)
      done()
    })
    expect(Swal.getInput().value).to.equal('')
    const placeholderOption = Swal.getInput().querySelector('option')
    expect(placeholderOption.disabled).to.equal(true)
    expect(placeholderOption.selected).to.equal(true)
    expect(placeholderOption.textContent).to.equal('Choose an item')
    Swal.getInput().value = selected
    Swal.clickConfirm()
  })

  it('input select with only optgroups options', (done) => {
    const selected = 'três ponto dois'
    Swal.fire({
      input: 'select',
      inputOptions: {
        dois: { 'dois ponto um': 2.1, 'dois ponto dois': 2.2 },
        três: { 'três ponto um': 3.1, 'três ponto dois': 3.2 },
      },
      inputPlaceholder: 'Choose an item',
    }).then((result) => {
      expect(result.value).to.equal(selected)
      done()
    })
    expect(Swal.getInput().value).to.equal('')
    const placeholderOption = Swal.getInput().querySelector('option')
    expect(placeholderOption.disabled).to.equal(true)
    expect(placeholderOption.selected).to.equal(true)
    expect(placeholderOption.textContent).to.equal('Choose an item')
    Swal.getInput().value = selected
    Swal.clickConfirm()
  })

  it('input select with inputOptions as Promise', (done) => {
    Swal.fire({
      input: 'select',
      inputOptions: Promise.resolve({ one: 1, two: 2 }),
      didOpen: () => {
        setTimeout(() => {
          Swal.getInput().value = 'one'
          expect(Swal.getInput().value).to.equal('one')
          done()
        }, TIMEOUT)
      },
    })
  })

  it('input select with inputOptions as object containing toPromise', (done) => {
    Swal.fire({
      input: 'select',
      inputOptions: {
        toPromise: () => Promise.resolve({ three: 3, four: 4 }),
      },
      didOpen: () => {
        setTimeout(() => {
          Swal.getInput().value = 'three'
          expect(Swal.getInput().value).to.equal('three')
          done()
        }, TIMEOUT)
      },
    })
  })

  it('should throw console error and hide the loader when inputOptions as a Promise rejects', (done) => {
    const spy = cy.spy(console, 'error')
    SwalWithoutAnimation.fire({
      input: 'select',
      inputOptions: Promise.reject(new Error('options promise rejected')),
      didOpen: () => {
        setTimeout(() => {
          expect(
            spy.calledWith('SweetAlert2: Error in inputOptions promise: Error: options promise rejected')
          ).to.equal(true)
          expect(Swal.isLoading()).to.equal(false)
          expect(isVisible(Swal.getConfirmButton())).to.equal(true)
          done()
        }, TIMEOUT)
      },
    })
  })

  it('should support inputOptions with toPromise() that returns a thenable without catch()', (done) => {
    const thenable = { then: (onFulfilled) => onFulfilled({ one: 'One', two: 'Two' }) }
    SwalWithoutAnimation.fire({
      input: 'select',
      inputOptions: { toPromise: () => thenable },
      didOpen: () => {
        setTimeout(() => {
          expect(Swal.getInput().querySelectorAll('option').length).to.equal(2)
          expect(Swal.isLoading()).to.equal(false)
          done()
        }, TIMEOUT)
      },
    })
  })

  it('input text w/ inputPlaceholder as configuration', () => {
    Swal.fire({
      input: 'text',
      inputPlaceholder: 'placeholder text',
    })
    expect(Swal.getInput().value).to.equal('')
    expect(Swal.getInput().placeholder).to.equal('placeholder text')
  })

  it('input checkbox', (done) => {
    Swal.fire({ input: 'checkbox', inputAttributes: { name: 'test-checkbox' } }).then((result) => {
      expect(checkbox.getAttribute('name')).to.equal('test-checkbox')
      expect(result.value).to.equal(1)
      done()
    })
    const checkbox = $('.swal2-checkbox input')
    expect(isVisible(checkbox)).to.equal(true)
    checkbox.checked = true
    Swal.clickConfirm()
  })

  it('input range', () => {
    Swal.fire({ input: 'range', inputAttributes: { min: 1, max: 10 }, inputValue: 5 })
    const input = Swal.getInput()
    const output = $('.swal2-range output')
    expect(isVisible(input)).to.equal(true)
    expect(isVisible(output)).to.equal(true)
    expect(input.getAttribute('min')).to.equal('1')
    expect(input.getAttribute('max')).to.equal('10')
    expect(input.value).to.equal('5')
    input.value = 10
    dispatchCustomEvent(input, 'input')
    expect(output.textContent).to.equal('10')
    input.value = 9
    dispatchCustomEvent(input, 'change')
    expect(output.textContent).to.equal('9')
  })

  for (const [inputValue, expected] of [
    ['', '6'],
    [0, '2'],
    [20, '10'],
  ]) {
    it(`shows the value a range input will submit on opening with ${JSON.stringify(inputValue)}`, () => {
      const result = SwalWithoutAnimation.fire({
        input: 'range',
        inputAttributes: { min: 2, max: 10 },
        inputValue,
      })

      expect(Swal.getInput().value).to.equal(expected)
      expect($('.swal2-range output').textContent).to.equal(expected)
      Swal.clickConfirm()
      return result.then(({ value }) => {
        expect(value).to.equal(expected)
      })
    })
  }

  it('input type "select" should render inputPlaceholder and inputOptions as text (XSS)', () => {
    const payload = (name) => `<img src="data:," onerror="alert(1)">${name} &amp; co`
    SwalWithoutAnimation.fire({
      input: 'select',
      inputPlaceholder: payload('placeholder'),
      inputOptions: { a: payload('option'), group: { b: payload('nested') } },
    })
    const options = Array.from($('.swal2-select').querySelectorAll('option'))
    expect(options.map((option) => option.text)).to.deep.equal(['placeholder & co', 'option & co', 'nested & co'])
    expect($('.swal2-select').querySelector('img')).to.equal(null)
  })

  it('input type "select", inputOptions Map', () => {
    const inputOptions = new Map()
    inputOptions.set(2, 'Richard Stallman')
    inputOptions.set(1, 'Linus Torvalds')
    SwalWithoutAnimation.fire({
      input: 'select',
      inputOptions,
      inputValue: 1,
    })
    expect($('.swal2-select').querySelectorAll('option').length).to.equal(2)
    expect($('.swal2-select option:nth-child(1)').innerHTML).to.equal('Richard Stallman')
    expect($('.swal2-select option:nth-child(1)').value).to.equal('2')
    expect($('.swal2-select option:nth-child(2)').innerHTML).to.equal('Linus Torvalds')
    expect($('.swal2-select option:nth-child(2)').value).to.equal('1')
    expect($('.swal2-select option:nth-child(2)').selected).to.equal(true)
  })

  it('input type "select", inputOptions Map with optgroup and root options', () => {
    const inputOptions = new Map()
    inputOptions.set(2, 'Richard Stallman')
    inputOptions.set(1, 'Linus Torvalds')

    const optGroup1Options = new Map()
    optGroup1Options.set(100, 'jQuery')
    optGroup1Options.set(200, 'ReactJS')
    optGroup1Options.set(300, 'VueJS')
    inputOptions.set('Frameworks optgroup', optGroup1Options)

    SwalWithoutAnimation.fire({
      input: 'select',
      inputOptions,
      inputValue: 1,
    })
    expect($('.swal2-select').querySelectorAll('option').length).to.equal(5)
    expect($('.swal2-select').querySelectorAll('optgroup').length).to.equal(1)
    expect($('.swal2-select option:nth-child(1)').innerHTML).to.equal('Richard Stallman')
    expect($('.swal2-select option:nth-child(1)').value).to.equal('2')
    expect($('.swal2-select option:nth-child(2)').innerHTML).to.equal('Linus Torvalds')
    expect($('.swal2-select option:nth-child(2)').value).to.equal('1')
    expect($('.swal2-select option:nth-child(2)').selected).to.equal(true)
    expect($('.swal2-select optgroup option:nth-child(1)').innerHTML).to.equal('jQuery')
    expect($('.swal2-select optgroup option:nth-child(1)').value).to.equal('100')
    expect($('.swal2-select optgroup option:nth-child(2)').innerHTML).to.equal('ReactJS')
    expect($('.swal2-select optgroup option:nth-child(2)').value).to.equal('200')
    expect($('.swal2-select optgroup option:nth-child(3)').innerHTML).to.equal('VueJS')
    expect($('.swal2-select optgroup option:nth-child(3)').value).to.equal('300')
  })

  it('input type "select", inputOptions Map with only optgroup options', () => {
    const inputOptions = new Map()

    const frameworkOptGroupOptions = new Map()
    frameworkOptGroupOptions.set('100', 'jQuery')
    frameworkOptGroupOptions.set('200', 'ReactJS')
    frameworkOptGroupOptions.set('300', 'VueJS')
    inputOptions.set('Frameworks optgroup', frameworkOptGroupOptions)

    const libOptGroupOptions = new Map()
    libOptGroupOptions.set('1000', 'SweetAlert2')
    libOptGroupOptions.set('2000', 'Bootstrap4')
    inputOptions.set('Library optgroup', libOptGroupOptions)

    SwalWithoutAnimation.fire({
      input: 'select',
      inputOptions,
      inputValue: '1000',
    })
    expect($('.swal2-select').querySelectorAll('option').length).to.equal(5)
    expect($('.swal2-select').querySelectorAll('optgroup').length).to.equal(2)
    expect($('.swal2-select optgroup:nth-child(1) option:nth-child(1)').innerHTML).to.equal('jQuery')
    expect($('.swal2-select optgroup:nth-child(1) option:nth-child(1)').value).to.equal('100')
    expect($('.swal2-select optgroup:nth-child(1) option:nth-child(2)').innerHTML).to.equal('ReactJS')
    expect($('.swal2-select optgroup:nth-child(1) option:nth-child(2)').value).to.equal('200')
    expect($('.swal2-select optgroup:nth-child(1) option:nth-child(3)').innerHTML).to.equal('VueJS')
    expect($('.swal2-select optgroup:nth-child(1) option:nth-child(3)').value).to.equal('300')
    expect($('.swal2-select optgroup:nth-child(2) option:nth-child(1)').innerHTML).to.equal('SweetAlert2')
    expect($('.swal2-select optgroup:nth-child(2) option:nth-child(1)').value).to.equal('1000')
    expect($('.swal2-select optgroup:nth-child(2) option:nth-child(1)').selected).to.equal(true)
    expect($('.swal2-select optgroup:nth-child(2) option:nth-child(2)').innerHTML).to.equal('Bootstrap4')
    expect($('.swal2-select optgroup:nth-child(2) option:nth-child(2)').value).to.equal('2000')
  })

  it('input type "radio", inputOptions Map', () => {
    const inputOptions = new Map()
    inputOptions.set(2, 'Richard Stallman')
    inputOptions.set(1, 'Linus Torvalds')
    Swal.fire({
      input: 'radio',
      inputOptions,
      inputValue: 1,
    })
    expect($('.swal2-radio').querySelectorAll('label').length).to.equal(2)
    expect($('.swal2-radio label:nth-child(1)').textContent).to.equal('Richard Stallman')
    expect($('.swal2-radio label:nth-child(1) input').value).to.equal('2')
    expect($('.swal2-radio label:nth-child(2)').textContent).to.equal('Linus Torvalds')
    expect($('.swal2-radio label:nth-child(2) input').value).to.equal('1')
    expect($('.swal2-radio label:nth-child(2) input').checked).to.equal(true)
  })

  it('inputValue: 0 should select the option with value 0 in select and radio inputs', () => {
    const inputOptions = new Map()
    inputOptions.set(1, 'One')
    inputOptions.set(0, 'Zero')

    SwalWithoutAnimation.fire({
      input: 'select',
      inputOptions,
      inputValue: 0,
    })
    expect($('.swal2-select option:nth-child(1)').selected).to.equal(false)
    expect($('.swal2-select option:nth-child(2)').selected).to.equal(true)

    SwalWithoutAnimation.fire({
      input: 'radio',
      inputOptions,
      inputValue: 0,
    })
    expect($('.swal2-radio label:nth-child(1) input').checked).to.equal(false)
    expect($('.swal2-radio label:nth-child(2) input').checked).to.equal(true)
  })

  it('input radio', () => {
    Swal.fire({
      input: 'radio',
      inputOptions: {
        one: 'one',
        two: 'two',
      },
    })
    expect($('.swal2-radio').querySelectorAll('label').length).to.equal(2)
    expect($('.swal2-radio').querySelectorAll('input[type="radio"]').length).to.equal(2)
  })

  it('popup should expand and shrink accordingly to textarea width', (done) => {
    SwalWithoutAnimation.fire({
      input: 'textarea',
    })
    setTimeout(() => {
      Swal.getInput().style.width = '600px'
      setTimeout(() => {
        expect(Swal.getPopup().style.width).to.equal('656px')
        Swal.getInput().style.width = '100px'
        setTimeout(() => {
          expect(Swal.getPopup().style.width).to.equal('')
          done()
        })
      })
    })
  })

  it('popup should keep the custom width when textarea value is a promise', (done) => {
    SwalWithoutAnimation.fire({
      input: 'textarea',
      width: 600,
      inputValue: new Promise((resolve) => {
        setTimeout(() => {
          resolve('foo')
        }, 10)
      }),
    })
    setTimeout(() => {
      expect(Swal.getInput().value).to.equal('foo')
      expect(Swal.getPopup().style.width).to.equal('600px')
      done()
    }, 20)
  })

  it('should not fail if textarea value is a promise and popup is closed before the promise is resolved', (done) => {
    SwalWithoutAnimation.fire({
      input: 'textarea',
      width: 600,
      inputValue: new Promise((resolve) => {
        setTimeout(() => {
          resolve('foo')
        }, 10)
      }),
      didOpen: () => {
        Swal.close()
      },
    })
    setTimeout(() => {
      done()
    }, 20)
  })

  it('returnInputValueOnDeny: true should pass the input value as result.value', (done) => {
    SwalWithoutAnimation.fire({
      input: 'text',
      inputValue: 'returnInputValueOnDeny',
      returnInputValueOnDeny: true,
    }).then((result) => {
      expect(result).to.eql({
        value: 'returnInputValueOnDeny',
        isConfirmed: false,
        isDenied: true,
        isDismissed: false,
      })
      done()
    })
    Swal.clickDeny()
  })

  it(`returnInputValueOnDeny: true should throw warning if the input params isn't set`, () => {
    const spy = cy.spy(console, 'error')
    SwalWithoutAnimation.fire({
      showDenyButton: true,
      returnInputValueOnDeny: true,
    })
    Swal.clickDeny()
    expect(
      spy.calledWith('SweetAlert2: The "input" parameter is needed to be set when using returnInputValueOnDeny')
    ).to.equal(true)
  })

  it('disable/enable input', () => {
    Swal.fire('(disable/enable)Input should not fail if there is no input')
    Swal.disableInput()
    Swal.enableInput()

    Swal.fire({
      input: 'text',
    })

    Swal.disableInput()
    expect(Swal.getInput().disabled).to.equal(true)
    Swal.enableInput()
    expect(Swal.getInput().disabled).to.equal(false)

    Swal.fire({
      input: 'radio',
      inputOptions: {
        one: 'one',
        two: 'two',
      },
    })

    Swal.disableInput()
    Array.from($('.swal2-radio').querySelectorAll('radio')).forEach((radio) => {
      expect(radio.disabled).to.equal(true)
    })
    Swal.enableInput()
    Array.from($('.swal2-radio').querySelectorAll('radio')).forEach((radio) => {
      expect(radio.disabled).to.equal(false)
    })
  })

  it('should throw console error about unexpected type of InputOptions', () => {
    const spy = cy.spy(console, 'error')
    Swal.fire({ input: 'select', inputOptions: 'invalid-input-options' })
    expect(
      spy.calledWith('SweetAlert2: Unexpected type of inputOptions! Expected object, Map or Promise, got string')
    ).to.equal(true)
  })

  it('multiple inputs', (done) => {
    Swal.fire({
      html: '<input id="swal-input1" class="swal2-input">' + '<input id="swal-input2" class="swal2-input">',
      preConfirm: () => {
        return [document.getElementById('swal-input1').value, document.getElementById('swal-input2').value]
      },
      didOpen: () => {
        document.getElementById('swal-input1').value = 'foo'
        document.getElementById('swal-input2').value = 'bar'
        Swal.clickConfirm()
      },
    }).then((result) => {
      expect(result.value).to.eql(['foo', 'bar'])
      done()
    })
  })
})

describe('Validation', () => {
  it('input.checkValidity()', (done) => {
    Swal.fire({
      input: 'tel',
      inputAttributes: {
        pattern: '[0-9]{3}-[0-9]{3}-[0-9]{4}',
      },
      validationMessage: 'Invalid phone number',
      customClass: {
        validationMessage: 'my-validation-message',
      },
    }).then((result) => {
      expect(result.value).to.equal('123-456-7890')
      done()
    })
    Swal.getInput().value = 'blah-blah'
    Swal.clickConfirm()
    setTimeout(() => {
      expect(Swal.getConfirmButton().disabled).to.equal(false)
      expect(Swal.getDenyButton().disabled).to.equal(false)
      expect(Swal.getCancelButton().disabled).to.equal(false)
      expect(isVisible(Swal.getValidationMessage())).to.equal(true)
      expect(Swal.getValidationMessage().textContent).to.equal('Invalid phone number')
      expect(Swal.getValidationMessage().classList.contains('my-validation-message')).to.equal(true)
      Swal.getInput().value = '123-456-7890'
      Swal.clickConfirm()
    }, TIMEOUT)
  })

  it('validation message', (done) => {
    const inputValidator = (value) => Promise.resolve(!value && 'no falsy values')

    SwalWithoutAnimation.fire({ input: 'text', inputValidator })
    expect(isHidden(Swal.getValidationMessage())).to.equal(true)
    setTimeout(() => {
      const initialModalHeight = Swal.getPopup().offsetHeight

      Swal.clickConfirm()
      setTimeout(() => {
        expect(isVisible(Swal.getValidationMessage())).to.equal(true)
        expect(Swal.getValidationMessage().textContent).to.equal('no falsy values')
        expect(Swal.getInput().getAttribute('aria-invalid')).to.equal('true')
        expect(Swal.getPopup().offsetHeight > initialModalHeight).to.equal(true)

        Swal.getInput().value = 'blah-blah'

        // setting the value programmatically will not trigger the 'input' event,
        // doing that manually
        const event = document.createEvent('Event')
        event.initEvent('input', true, true)
        Swal.getInput().dispatchEvent(event)

        expect(isHidden(Swal.getValidationMessage())).to.equal(true)
        expect(Swal.getInput().getAttribute('aria-invalid')).to.equal(null)
        expect(Swal.getPopup().offsetHeight === initialModalHeight).to.equal(true)
        done()
      }, TIMEOUT)
    }, TIMEOUT)
  })

  it('should hide the validation message when another radio is checked', (done) => {
    SwalWithoutAnimation.fire({
      input: 'radio',
      inputOptions: { one: 'one', two: 'two' },
      inputValidator: (value) => !value && 'choose something',
    })
    Swal.clickConfirm()
    setTimeout(() => {
      const [firstRadio, secondRadio] = $('.swal2-radio').querySelectorAll('input')
      expect(isVisible(Swal.getValidationMessage())).to.equal(true)
      expect(firstRadio.getAttribute('aria-invalid')).to.equal('true')

      secondRadio.click()
      expect(isHidden(Swal.getValidationMessage())).to.equal(true)
      expect(firstRadio.getAttribute('aria-invalid')).to.equal(null)
      expect(firstRadio.getAttribute('aria-describedby')).to.equal(null)
      expect(firstRadio.classList.contains('swal2-inputerror')).to.equal(false)
      done()
    }, TIMEOUT)
  })

  it('should keep the validation message shown by a change listener of a radio', () => {
    SwalWithoutAnimation.fire({
      input: 'radio',
      inputOptions: { one: 'one', two: 'two' },
    })
    const radios = $('.swal2-radio').querySelectorAll('input')
    radios.forEach((radio) => {
      radio.addEventListener('change', () => Swal.showValidationMessage(`${radio.value} is taken`))
    })
    const [firstRadio, secondRadio] = radios
    firstRadio.click()
    expect(isVisible(Swal.getValidationMessage())).to.equal(true)
    expect(Swal.getValidationMessage().textContent).to.equal('one is taken')

    secondRadio.click()
    expect(isVisible(Swal.getValidationMessage())).to.equal(true)
    expect(Swal.getValidationMessage().textContent).to.equal('two is taken')
    expect(firstRadio.getAttribute('aria-invalid')).to.equal(null)
    expect(secondRadio.getAttribute('aria-invalid')).to.equal('true')
  })

  it('validation message with object containing toPromise', (done) => {
    SwalWithoutAnimation.fire({
      input: 'text',
      inputValidator: (value, validationMessage) => ({
        toPromise: () => Promise.resolve(!value && validationMessage),
      }),
      validationMessage: 'no falsy values',
    })

    setTimeout(() => {
      Swal.clickConfirm()
      setTimeout(() => {
        expect(isVisible(Swal.getValidationMessage())).to.equal(true)
        expect(Swal.getValidationMessage().textContent).to.equal('no falsy values')
        done()
      }, TIMEOUT)
    }, TIMEOUT)
  })

  it('default email validator: test@example.com', (done) => {
    defaultInputValidators.email('test@example.com').then((data) => {
      expect(data).to.equal(undefined)
      done()
    })
  })

  it(`default email validator: o'test@example.com`, (done) => {
    defaultInputValidators.email(`o'test@example.com`).then((data) => {
      expect(data).to.equal(undefined)
      done()
    })
  })

  it(`default email validator: invalid email`, (done) => {
    defaultInputValidators.email(`invalid email@example.com`).then((data) => {
      expect(data).to.equal('Invalid email address')
      done()
    })
  })

  it('default URL validator: https://google.com', (done) => {
    defaultInputValidators.url('https://google.com').then((data) => {
      expect(data).to.equal(undefined)
      done()
    })
  })

  it('default URL validator: http://g.co', (done) => {
    defaultInputValidators.url('http://g.co').then((data) => {
      expect(data).to.equal(undefined)
      done()
    })
  })

  it('default URL validator: http://foo.localhost/', (done) => {
    defaultInputValidators.url('http://foo.localhost/').then((data) => {
      expect(data).to.equal(undefined)
      done()
    })
  })

  it('default URL validator: uppercase scheme and host', (done) => {
    defaultInputValidators.url('HTTPS://EXAMPLE.COM/Path').then((data) => {
      expect(data).to.equal(undefined)
      done()
    })
  })

  ;[
    'https://en.wikipedia.org/wiki/Mercury_(planet)',
    'https://www.google.com/maps/@37.5665,126.978,15z',
    'https://ko.wikipedia.org/wiki/대한민국',
    'https://münchen.de/',
    'http://localhost:3000/',
    'http://192.168.0.1/',
  ].forEach((url) => {
    it(`default URL validator: ${url}`, (done) => {
      defaultInputValidators.url(url).then((data) => {
        expect(data).to.equal(undefined)
        done()
      })
    })
  })

  ;[
    'invalid url',
    'https://',
    'http:example.com',
    'https://exa mple.com',
    'https://example.com/<b>',
    'https://example.com:99999',
    'ftp://example.com',
  ].forEach((url) => {
    it(`default URL validator: invalid url ${url}`, (done) => {
      defaultInputValidators.url(url).then((data) => {
        expect(data).to.equal('Invalid URL')
        done()
      })
    })
  })
})

describe('inputAttributes', () => {
  it('input text w/ placeholder', () => {
    Swal.fire({
      input: 'text',
      inputAttributes: {
        placeholder: 'placeholder text',
      },
    })
    expect(Swal.getInput().value).to.equal('')
    expect(Swal.getInput().placeholder).to.equal('placeholder text')
  })

  it('input file w/ placeholder', () => {
    Swal.fire({
      input: 'file',
      inputAttributes: {
        placeholder: 'placeholder text',
      },
    })
    expect(Swal.getInput().value).to.equal('')
    expect(Swal.getInput().placeholder).to.equal('placeholder text')
  })

  it('input textarea w/ placeholder', () => {
    Swal.fire({
      input: 'textarea',
      inputAttributes: {
        placeholder: 'Provide your input here',
      },
    })
    expect(Swal.getInput().value).to.equal('')
    expect(Swal.getInput().placeholder).to.equal('Provide your input here')
  })
})

describe('inputValue', () => {
  it('inputValue number', () => {
    Swal.fire({ input: 'text', inputValue: 333 })
    expect(Swal.getInput().value).to.equal('333')
  })

  it('inputValue with object containing toPromise', (done) => {
    Swal.fire({
      input: 'text',
      inputValue: {
        toPromise: () => Promise.resolve('test'),
      },
      didOpen: () => {
        setTimeout(() => {
          expect(Swal.getInput().value).to.equal('test')
          done()
        }, TIMEOUT)
      },
    })
  })

  it('inputValue as a Promise', (done) => {
    const spy = cy.spy(console, 'warn')
    const inputTypes = ['text', 'email', 'number', 'tel', 'textarea']
    const value = '1.1 input value'
    const inputValue = new Promise((resolve) => {
      resolve('1.1 input value')
    })

    function showPopupWithInput() {
      const input = inputTypes.pop()
      SwalWithoutAnimation.fire({
        input,
        inputValue,
        didOpen: () => {
          setTimeout(() => {
            expect(Swal.getInput().value).to.equal(input === 'number' ? parseFloat(value).toString() : value)
            if (inputTypes.length) {
              showPopupWithInput()
            } else {
              done()
            }
          }, TIMEOUT)
        },
      })
    }
    showPopupWithInput()
    expect(spy.notCalled).to.equal(true)
  })

  it('should throw console error when inputValue as a Promise rejects', (done) => {
    const spy = cy.spy(console, 'error')
    SwalWithoutAnimation.fire({
      input: 'text',
      inputValue: new Promise((resolve, reject) => {
        reject(new Error('input promise rejected'))
      }),
      didOpen: () => {
        setTimeout(() => {
          expect(spy.calledWith('SweetAlert2: Error in inputValue promise: Error: input promise rejected')).to.equal(
            true
          )
          done()
        }, TIMEOUT)
      },
    })
  })

  it('should throw console warning about unexpected type of inputValue for input: text', () => {
    const spy = cy.spy(console, 'warn')
    Swal.fire({ input: 'text', inputValue: undefined })
    expect(
      spy.calledWith(
        'SweetAlert2: Unexpected type of inputValue! Expected "string", "number" or "Promise", got "undefined"'
      )
    ).to.equal(true)
  })

  it('should throw console warning about unexpected type of inputValue for input: textarea', () => {
    const spy = cy.spy(console, 'warn')
    Swal.fire({ input: 'textarea', inputValue: {} })
    expect(
      spy.calledWith(
        'SweetAlert2: Unexpected type of inputValue! Expected "string", "number" or "Promise", got "object"'
      )
    ).to.equal(true)
  })

  it('inputValue can be null', () => {
    const spy = cy.spy(console, 'error')
    Swal.fire({ input: 'select', inputOptions: { a: 'a' }, inputValue: null })
    expect(spy.notCalled).to.equal(true)
  })
})

describe('Mixins', () => {
  it('basic mixin', (done) => {
    const MySwal = Swal.mixin({ title: '1_title' })
    const swal = MySwal.fire({
      didOpen: () => {
        expect(MySwal.getTitle().textContent).to.equal('1_title')
        MySwal.clickConfirm()
      },
    })
    expect(swal instanceof MySwal).to.equal(true)
    expect(swal instanceof Swal).to.equal(true)
    swal.then((result) => {
      expect(result).to.eql({
        value: true,
        isConfirmed: true,
        isDenied: false,
        isDismissed: false,
      })
      done()
    })
  })

  it('mixins and shorthand calls', (done) => {
    const MySwal = Swal.mixin({
      title: 'no effect',
      html: 'no effect',
      didOpen: () => {
        expect(MySwal.getTitle().textContent).to.equal('2_title')
        expect(MySwal.getHtmlContainer().textContent).to.equal('2_html')
        MySwal.clickConfirm()
        done()
      },
    })
    MySwal.fire('2_title', '2_html')
  })

  it('mixins precedence', () => {
    Swal.mixin({ title: '1' }).mixin({ title: '2' }).fire()
    expect(Swal.getTitle().textContent).to.equal('2')
  })

  it('params from 2nd mixin should override params from 1st mixin', (done) => {
    Swal.mixin({ showClass: { popup: 'i-should-be-overridden' } })
      .mixin({ showClass: { backdrop: 'backdrop-custom-show-class' } })
      .fire({
        didOpen: () => {
          setTimeout(() => {
            expect(Swal.getContainer().classList.contains('backdrop-custom-show-class')).to.equal(true)
            expect(Swal.getPopup().classList.contains('i-should-be-overridden')).to.equal(false)
            done()
          }, SHOW_CLASS_TIMEOUT)
        },
      })
  })

  it('params from fire() should override params from mixin()', (done) => {
    Swal.mixin({ showClass: { popup: 'i-should-be-overridden' } }).fire({
      showClass: { backdrop: 'backdrop-custom-show-class' },
      didOpen: () => {
        setTimeout(() => {
          expect(Swal.getContainer().classList.contains('backdrop-custom-show-class')).to.equal(true)
          expect(Swal.getPopup().classList.contains('i-should-be-overridden')).to.equal(false)
          done()
        }, SHOW_CLASS_TIMEOUT)
      },
    })
  })
})

describe('Vertical scrollbar', () => {
  it('makePopupScrollable() should scroll the tall popup instead of the container', (done) => {
    SwalWithoutAnimation.fire({
      backdrop: false,
      html: '<div style="height: 5000px">tall</div>',
      didOpen: (popup) => {
        const container = Swal.getContainer()
        makePopupScrollable(container, popup)
        setTimeout(() => {
          expect(popup.scrollTop).to.equal(0)
          expect(popup.scrollHeight).to.be.greaterThan(5000)
          expect(popup.offsetHeight).to.be.lessThan(container.clientHeight)
          expect(container.scrollHeight).to.equal(container.clientHeight)
          expect(window.getComputedStyle(container).pointerEvents).to.equal('none')
          done()
        }, TIMEOUT)
      },
    })
  })

  it('should be visible on container and it should be scrolled to top', (done) => {
    SwalWithoutAnimation.fire({
      imageUrl: 'https://placeholder.pics/svg/300x1500',
      imageHeight: 1500,
      imageAlt: 'A tall image',
      didOpen: () => {
        expect(Swal.getContainer().scrollTop).to.equal(0)
        setTimeout(() => {
          expect(Swal.getContainer().style.overflowY).to.equal('auto')
          Swal.close()
          done()
        }, SHOW_CLASS_TIMEOUT)
      },
    })
  })

  it('should be hidden and the according padding-right should be set', (done) => {
    ensureClosed()
    const talltDiv = document.createElement('div')
    talltDiv.innerHTML = Array(100).join('<div>lorem ipsum</div>')
    document.body.appendChild(talltDiv)
    document.body.style.paddingRight = '30px'

    const scrollbarWidth = measureScrollbar()

    SwalWithoutAnimation.fire({
      title: 'The body has visible scrollbar, I will hide it and adjust padding-right on body',
      didClose: () => {
        expect(bodyStyles.paddingRight).to.equal('30px')
        document.body.removeChild(talltDiv)
        done()
      },
    })

    const bodyStyles = window.getComputedStyle(document.body)
    expect(bodyStyles.paddingRight).to.equal(`${scrollbarWidth + 30}px`)
    expect(bodyStyles.overflow).to.equal('hidden')
    Swal.close()
  })

  it('scrollbarPadding disabled', () => {
    const talltDiv = document.createElement('div')
    talltDiv.innerHTML = Array(100).join('<div>lorem ipsum</div>')
    document.body.appendChild(talltDiv)
    document.body.style.paddingRight = '30px'

    SwalWithoutAnimation.fire({
      title: 'Padding right adjustment disabled',
      scrollbarPadding: false,
      didClose: () => {
        document.body.removeChild(talltDiv)
      },
    })

    const bodyStyles = window.getComputedStyle(document.body)
    expect(bodyStyles.paddingRight).to.equal('30px')
    Swal.close()
  })

  it('should adjust body padding if overflow-y: scroll is set on body', () => {
    document.body.innerHTML = ''
    document.body.style.overflowY = 'scroll'
    document.body.style.paddingRight = '30px'

    const scrollbarWidth = measureScrollbar()

    SwalWithoutAnimation.fire({
      title: 'no padding right adjustment when overflow-y: scroll is set on body',
    })

    const bodyStyles = window.getComputedStyle(document.body)
    expect(bodyStyles.paddingRight).to.equal(`${scrollbarWidth + 30}px`)
  })

  it('should be restored before a toast is fired after a modal', (done) => {
    const talltDiv = document.createElement('div')
    talltDiv.innerHTML = Array(100).join('<div>lorem ipsum</div>')
    document.body.appendChild(talltDiv)
    document.body.style.paddingRight = '30px'

    SwalWithoutAnimation.fire({
      title: 'The body has visible scrollbar, I will hide it and adjust padding-right on body',
    }).then(() => {
      Swal.fire({
        text: 'Body padding-right should be restored',
        toast: true,
        didOpen: () => {
          expect(bodyStyles.paddingRight).to.equal('30px')
          document.body.removeChild(talltDiv)
          done()
        },
      })
    })

    const bodyStyles = window.getComputedStyle(document.body)
    Swal.close()
  })

  it('should not add body padding if body has overflow-y: hidden', () => {
    const talltDiv = document.createElement('div')
    talltDiv.innerHTML = Array(100).join('<div>lorem ipsum</div>')
    document.body.appendChild(talltDiv)
    document.body.style.paddingRight = '0px'
    document.body.style.overflowY = 'hidden'

    SwalWithoutAnimation.fire()

    const bodyStyles = window.getComputedStyle(document.body)
    expect(bodyStyles.paddingRight).to.equal('0px')
    document.body.removeChild(talltDiv)
    Swal.close()
  })
})

describe('Styling', () => {
  it('overriding toast styles with customClass', () => {
    const style = document.createElement('style')
    style.textContent = '.my-toast { padding: 1px } .my-toast-part { margin: 2px }'
    document.head.prepend(style)
    SwalWithoutAnimation.fire({
      toast: true,
      icon: 'info',
      title: 'title',
      html: 'html',
      footer: 'footer',
      showCloseButton: true,
      customClass: {
        popup: 'my-toast',
        icon: 'my-toast-part',
        title: 'my-toast-part',
        htmlContainer: 'my-toast-part',
        footer: 'my-toast-part',
        actions: 'my-toast-part',
        confirmButton: 'my-toast-part',
        closeButton: 'my-toast-part',
      },
    })
    expect(window.getComputedStyle(Swal.getPopup()).padding).to.equal('1px')
    document.querySelectorAll('.my-toast-part').forEach((el) => {
      expect(window.getComputedStyle(el).margin, el.className).to.equal('2px')
    })
    expect(document.querySelectorAll('.my-toast-part').length).to.equal(7)
    style.remove()
  })

  it('deny and cancel buttons are tinted by default and solid with a custom color', () => {
    const getStyle = (element) => window.getComputedStyle(element)
    const options = { showDenyButton: true, showCancelButton: true }

    SwalWithoutAnimation.fire(options)
    for (const button of [Swal.getDenyButton(), Swal.getCancelButton()]) {
      expect(getStyle(button).color).to.not.equal('rgb(255, 255, 255)')
      expect(button.style.getPropertyValue('--swal2-action-button-focus-box-shadow')).to.contain('50%, transparent')
    }

    // not only with variables and params
    const customStyle = document.createElement('style')
    customStyle.textContent = '.my-cancel { background-color: rgb(1, 1, 1) }'
    document.head.appendChild(customStyle)
    SwalWithoutAnimation.fire({ ...options, customClass: { cancelButton: 'my-cancel' } })
    expect(getStyle(Swal.getCancelButton()).color).to.equal('rgb(255, 255, 255)')
    Swal.update({ customClass: {} })
    expect(getStyle(Swal.getCancelButton()).color).to.not.equal('rgb(255, 255, 255)')
    customStyle.remove()

    SwalWithoutAnimation.fire({ ...options, cancelButtonColor: 'rgb(1, 2, 3)' })
    expect(getStyle(Swal.getCancelButton()).backgroundColor).to.equal('rgb(1, 2, 3)')
    expect(getStyle(Swal.getCancelButton()).color).to.equal('rgb(255, 255, 255)')
    expect(getStyle(Swal.getDenyButton()).color).to.not.equal('rgb(255, 255, 255)')

    const style = document.createElement('style')
    style.textContent = `:root {
      --swal2-cancel-button-background-color: rgb(4, 5, 6);
      --swal2-deny-button-background-color: rgb(7, 8, 9);
      --swal2-deny-button-color: rgb(10, 11, 12);
    }`
    document.head.appendChild(style)
    SwalWithoutAnimation.fire(options)
    expect(getStyle(Swal.getCancelButton()).backgroundColor).to.equal('rgb(4, 5, 6)')
    expect(getStyle(Swal.getCancelButton()).color).to.equal('rgb(255, 255, 255)')
    expect(getStyle(Swal.getDenyButton()).backgroundColor).to.equal('rgb(7, 8, 9)')
    expect(getStyle(Swal.getDenyButton()).color).to.equal('rgb(10, 11, 12)')
    style.remove()
  })

  it('success icon hides its border only on an opaque popup', () => {
    Swal.fire({ icon: 'success' })
    const getPart = () => Swal.getIcon().querySelector('.swal2-success-fix')
    expect(getPart().style.backgroundColor).to.contain('color')

    Swal.fire({ icon: 'success', background: 'rgba(1, 2, 3, 0.5)' })
    expect(getPart().style.backgroundColor).to.equal('transparent')

    Swal.fire({ icon: 'success', iconHtml: 'foo' })
    expect(window.getComputedStyle(Swal.getIcon()).clipPath).to.equal('none')
  })

  it('--swal2-icon-tint and --swal2-icon-ring replace the background of icons with an outline', () => {
    const getStyle = (element, pseudo) => window.getComputedStyle(element, pseudo)
    const style = document.createElement('style')
    style.textContent = 'div.swal2-container { --swal2-icon-tint: 0%; --swal2-icon-ring: 5px }'
    document.head.append(style)

    SwalWithoutAnimation.fire({ icon: 'error' })
    expect(getStyle(Swal.getIcon()).backgroundColor).to.match(/ 0\)$/)
    expect(getStyle(Swal.getIcon()).boxShadow).to.contain(' 5px inset')

    Swal.fire({ icon: 'success' })
    // the parts hiding the border have the color of the popup
    expect(getStyle(Swal.getIcon().querySelector('.swal2-success-fix')).backgroundColor).to.match(/1 1 1\)$/)
    expect(getStyle(Swal.getIcon().querySelector('.swal2-success-ring'), '::before').boxShadow).to.contain(' 5px inset')
    style.remove()
  })

  it('toasts have the color of the icon, custom values override it', () => {
    const getStyle = (element) => window.getComputedStyle(element)
    const options = { toast: true, icon: 'success', timer: 1000, timerProgressBar: true }

    SwalWithoutAnimation.fire(options)
    expect(getStyle(Swal.getTimerProgressBar()).backgroundColor).to.equal('rgb(165, 220, 134)')
    expect(getStyle(Swal.getPopup()).backgroundColor).to.not.equal('rgb(255, 255, 255)')

    Swal.update({ icon: 'error' })
    expect(getStyle(Swal.getTimerProgressBar()).backgroundColor).to.equal('rgb(242, 116, 116)')

    // the same color as the icon has, even if iconColor isn't a color
    SwalWithoutAnimation.fire({ ...options, iconColor: 'inherit' })
    expect(getStyle(Swal.getTimerProgressBar()).backgroundColor).to.equal(getStyle(Swal.getPopup()).color)

    SwalWithoutAnimation.fire({ ...options, iconColor: 'rgb(1, 2, 3)', background: 'rgb(4, 5, 6)' })
    expect(getStyle(Swal.getTimerProgressBar()).backgroundColor).to.equal('rgb(1, 2, 3)')
    expect(getStyle(Swal.getPopup()).backgroundColor).to.equal('rgb(4, 5, 6)')

    const style = document.createElement('style')
    style.textContent = `
      div.swal2-container {
        --swal2-timer-progress-bar-background: rgb(7, 8, 9);
        --swal2-toast-border: 3px solid rgb(7, 8, 9);
      }
      .my-toast { background-color: rgb(10, 11, 12); }
    `
    document.head.append(style)
    SwalWithoutAnimation.fire({ ...options, customClass: { popup: 'my-toast' } })
    expect(getStyle(Swal.getPopup()).backgroundColor).to.equal('rgb(10, 11, 12)')
    expect(getStyle(Swal.getTimerProgressBar()).backgroundColor).to.equal('rgb(7, 8, 9)')
    expect(getStyle(Swal.getPopup()).borderTopColor).to.equal('rgb(7, 8, 9)')
    expect(getStyle(Swal.getPopup()).borderTopWidth).to.equal('3px')
    style.remove()
  })

  it('customClass styles override the styles of toasts, icons are animated only by customClass', (done) => {
    const style = document.createElement('style')
    style.textContent = `
      .my-timer-progress-bar { height: 9px; }
      .my-icon { animation: my-animation 1s; }
    `
    document.head.prepend(style)
    Swal.fire({
      toast: true,
      icon: 'error',
      timer: 1000,
      timerProgressBar: true,
      customClass: { icon: 'my-icon', timerProgressBar: 'my-timer-progress-bar' },
      didOpen: () => {
        expect(window.getComputedStyle(Swal.getTimerProgressBar()).height).to.equal('9px')
        expect(window.getComputedStyle(Swal.getIcon()).animationName).to.equal('my-animation')
        expect(window.getComputedStyle($('.swal2-x-mark')).animationName).to.equal('none')
        style.remove()
        done()
      },
    })
  })

  it('overriding styles with customClass', (done) => {
    const style = document.createElement('style')
    style.textContent = `
      .my-container {
        z-index: 9999;
      }
      .my-popup {
        width: 500px;
      }
      .my-title {
        font-size: 10px;
      }
      .my-close-button {
        font-size: 11px;
      }
      .my-icon {
        width: 12px;
      }
      .my-html-container {
        padding: 0;
      }
      .my-image {
        max-width: 13px;
      }
      .my-input {
        font-size: 14px;
      }
      .my-input-label {
        margin: 0;
      }
      .my-validation-message {
        padding: 0;
      }
      .my-actions {
        padding: 1px;
      }
      .my-confirm-button {
        padding: 2px;
        color: red;
      }
      .my-deny-button {
        padding: 3px;
        color: red;
      }
      .my-cancel-button {
        padding: 4px;
        color: red;
      }
      .my-loader {
        border-width: 7px;
      }
      .my-footer {
        padding: 8px;
      }
      .my-timer-progress-bar {
        height: 9px;
      }
    `
    document.head.prepend(style)
    Swal.fire({
      title: 'title',
      icon: 'success',
      imageUrl: '/assets/swal2-logo.png',
      input: 'text',
      inputLabel: 'inputLabel',
      showDenyButton: true,
      showCancelButton: true,
      footer: 'footer',
      timer: 1000,
      timerProgressBar: true,
      customClass: {
        container: 'my-container',
        popup: 'my-popup',
        title: 'my-title',
        closeButton: 'my-close-button',
        icon: 'my-icon',
        htmlContainer: 'my-html-container',
        image: 'my-image',
        input: 'my-input',
        inputLabel: 'my-input-label',
        validationMessage: 'my-validation-message',
        actions: 'my-actions',
        confirmButton: 'my-confirm-button',
        denyButton: 'my-deny-button',
        cancelButton: 'my-cancel-button',
        loader: 'my-loader',
        footer: 'my-footer',
        timerProgressBar: 'my-timer-progress-bar',
      },
      didOpen: () => {
        expect(window.getComputedStyle(Swal.getContainer()).zIndex).to.equal('9999')
        expect(window.getComputedStyle(Swal.getPopup()).width).to.equal('500px')
        expect(window.getComputedStyle(Swal.getTitle()).fontSize).to.equal('10px')
        expect(window.getComputedStyle(Swal.getCloseButton()).fontSize).to.equal('11px')
        expect(window.getComputedStyle(Swal.getIcon()).width).to.equal('12px')
        expect(window.getComputedStyle(Swal.getHtmlContainer()).paddingTop).to.equal('0px')
        expect(window.getComputedStyle(Swal.getHtmlContainer()).paddingLeft).to.equal('0px')
        expect(window.getComputedStyle(Swal.getImage()).maxWidth).to.equal('13px')
        expect(window.getComputedStyle(Swal.getInput()).fontSize).to.equal('14px')
        expect(window.getComputedStyle(Swal.getInputLabel()).margin).to.equal('0px')
        Swal.showValidationMessage('validationMessage')
        expect(window.getComputedStyle(Swal.getValidationMessage()).padding).to.equal('0px')
        expect(window.getComputedStyle(Swal.getActions()).padding).to.equal('1px')
        expect(window.getComputedStyle(Swal.getConfirmButton()).padding).to.equal('2px')
        expect(window.getComputedStyle(Swal.getConfirmButton()).color).to.equal('rgb(255, 0, 0)')
        expect(window.getComputedStyle(Swal.getDenyButton()).padding).to.equal('3px')
        expect(window.getComputedStyle(Swal.getDenyButton()).color).to.equal('rgb(255, 0, 0)')
        expect(window.getComputedStyle(Swal.getCancelButton()).padding).to.equal('4px')
        Swal.showLoading()
        expect(window.getComputedStyle(Swal.getCancelButton()).color).to.equal('rgb(255, 0, 0)')
        expect(window.getComputedStyle(Swal.getLoader()).borderWidth).to.equal('7px')
        expect(window.getComputedStyle(Swal.getFooter()).padding).to.equal('8px')
        expect(window.getComputedStyle(Swal.getTimerProgressBar()).height).to.equal('9px')
        done()
      },
    })
  })

  it('should not allow frameworks like bulma to ovrrride default styles', (done) => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/bulma/0.9.4/css/bulma.min.css'
    document.head.appendChild(link)
    Swal.fire({
      title: 'title',
      icon: 'success',
      imageUrl: '/assets/swal2-logo.png',
      input: 'text',
      inputLabel: 'inputLabel',
      showDenyButton: true,
      showCancelButton: true,
      footer: 'footer',
      timer: 1000,
      timerProgressBar: true,
      didOpen: () => {
        expect(window.getComputedStyle(Swal.getContainer()).zIndex).to.equal('1060')
        expect(window.getComputedStyle(Swal.getPopup()).width).to.equal('448px')
        expect(window.getComputedStyle(Swal.getTitle()).fontSize).to.equal('22px')
        expect(window.getComputedStyle(Swal.getCloseButton()).fontSize).to.equal('30px')
        expect(window.getComputedStyle(Swal.getCloseButton()).width).to.equal('48px')
        expect(window.getComputedStyle(Swal.getCloseButton()).height).to.equal('48px')
        expect(window.getComputedStyle(Swal.getIcon()).width).to.equal('80px')
        expect(window.getComputedStyle(Swal.getImage()).maxWidth).to.equal('100%')
        expect(window.getComputedStyle(Swal.getInput()).fontSize).to.equal('16px')
        expect(window.getComputedStyle(Swal.getInputLabel()).marginTop).to.equal('15px')
        Swal.showValidationMessage('validationMessage')
        expect(window.getComputedStyle(Swal.getValidationMessage()).padding).to.equal('6px 11.25px')
        expect(window.getComputedStyle(Swal.getActions()).padding).to.equal('0px')
        expect(window.getComputedStyle(Swal.getConfirmButton()).paddingTop).to.equal('11px')
        expect(window.getComputedStyle(Swal.getDenyButton()).paddingLeft).to.equal('20px')
        expect(window.getComputedStyle(Swal.getCancelButton()).paddingBottom).to.equal('11px')
        Swal.showLoading()
        expect(window.getComputedStyle(Swal.getLoader()).borderWidth).to.equal('4px')
        expect(window.getComputedStyle(Swal.getFooter()).paddingTop).to.equal('15px')
        expect(window.getComputedStyle(Swal.getTimerProgressBar()).height).to.equal('4px')
        done()
      },
    })
  })
})

const Toast = SwalWithoutAnimation.mixin({ toast: true })
const ToastWithoutAnimation = SwalWithoutAnimation.mixin({ toast: true })

describe('Toast', () => {
  it('.swal2-toast-shown', () => {
    Toast.fire()
    expect(document.body.classList.contains('swal2-toast-shown')).to.equal(true)
    expect(document.documentElement.classList.contains('swal2-toast-shown')).to.equal(true)
    Swal.fire()
    expect(document.body.classList.contains('swal2-toast-shown')).to.equal(false)
    expect(document.documentElement.classList.contains('swal2-toast-shown')).to.equal(false)
  })

  it('should throw console warnings for incompatible parameters', () => {
    const _consoleWarn = console.warn
    const spy = cy.spy(console, 'warn')

    Toast.fire({
      allowOutsideClick: true,
    })
    expect(spy.calledWith('SweetAlert2: The parameter "allowOutsideClick" is incompatible with toasts')).to.equal(true)

    console.warn = _consoleWarn
  })

  it('toast click closes when no buttons or input are specified', (done) => {
    Toast.fire({
      showConfirmButton: false,
    }).then((result) => {
      expect(result).to.eql({
        dismiss: Toast.DismissReason.close,
        isConfirmed: false,
        isDenied: false,
        isDismissed: true,
      })
      done()
    })
    Toast.getPopup().click()
  })

  it('toast click does not close if cancel button is present', (done) => {
    ToastWithoutAnimation.fire({
      showConfirmButton: false,
      showCancelButton: true,
    })
    Toast.getPopup().click()
    setTimeout(() => {
      expect(Toast.isVisible()).to.equal(true)
      done()
    })
  })

  it('toast click does not close if input option is specified', (done) => {
    ToastWithoutAnimation.fire({
      showConfirmButton: false,
      showCancelButton: false,
      input: 'text',
    })
    Toast.getPopup().click()
    setTimeout(() => {
      expect(Toast.isVisible()).to.equal(true)
      done()
    })
  })

  it('toast click respects the buttons set by Swal.update()', () => {
    ToastWithoutAnimation.fire({ showConfirmButton: false })
    Toast.update({ showConfirmButton: true })
    Toast.getPopup().click()
    expect(Toast.isVisible()).to.equal(true)
    Toast.update({ showConfirmButton: false })
    Toast.getPopup().click()
    expect(Toast.isVisible()).to.equal(false)
  })

  it('toast stays open when a click on its content hides the buttons', () => {
    ToastWithoutAnimation.fire({ html: '<button id="custom-button">Save</button>' })
    const button = Toast.getPopup().querySelector('#custom-button')
    button.addEventListener('click', () => Toast.update({ showConfirmButton: false }))
    button.click()
    expect(isHidden(Toast.getConfirmButton())).to.equal(true)
    expect(Toast.isVisible()).to.equal(true)
    Toast.getPopup().click()
    expect(Toast.isVisible()).to.equal(false)
  })

  it('toast stays open on click while preConfirm is pending and the buttons are hidden', (done) => {
    ToastWithoutAnimation.fire({
      preConfirm: () => {
        Toast.update({ showConfirmButton: false })
        return new Promise(() => {})
      },
    })
    Toast.clickConfirm()
    setTimeout(() => {
      expect(isHidden(Toast.getConfirmButton())).to.equal(true)
      Toast.getPopup().click()
      expect(Toast.isVisible()).to.equal(true)
      done()
    }, TIMEOUT)
  })

  it('toast stays open on click while preConfirm called by Swal.clickConfirm() is pending', (done) => {
    ToastWithoutAnimation.fire({
      showConfirmButton: false,
      preConfirm: () => new Promise(() => {}),
    })
    Toast.clickConfirm()
    expect(Toast.isVisible()).to.equal(true)
    setTimeout(() => {
      Toast.getPopup().click()
      expect(Toast.isVisible()).to.equal(true)
      done()
    }, TIMEOUT)
  })

  it('toast with topLayer should stay in the top layer when another popover opens', () => {
    ToastWithoutAnimation.fire({ topLayer: true })
    const popover = document.createElement('div')
    popover.setAttribute('popover', '')
    document.body.appendChild(popover)
    popover.showPopover()
    expect(Swal.getContainer().matches(':popover-open')).to.equal(true)
    popover.remove()
  })

  it('Body classes are removed after closing toats', (done) => {
    Toast.fire({
      didOpen: () => {
        Toast.close()
      },
      didClose: () => {
        expect(document.body.classList.contains('swal2-shown')).to.equal(false)
        expect(document.body.classList.contains('swal2-toast-shown')).to.equal(false)
        done()
      },
    })
  })

  it('Percentage width should work for toasts', () => {
    const targetDiv = document.createElement('div')
    document.body.appendChild(targetDiv)
    targetDiv.style.width = '300px'
    targetDiv.style.position = 'relative'

    ToastWithoutAnimation.fire({
      target: targetDiv,
      width: '50%',
    })

    Swal.getContainer().style.position = 'absolute'
    expect(window.getComputedStyle(Swal.getContainer()).width).to.equal('150px')
  })

  it('Should be possible to reverse buttons', () => {
    Swal.fire({
      toast: true,
      showCancelButton: true,
      reverseButtons: true,
    })
    expect(Swal.getCancelButton().nextElementSibling.innerText).to.equal('No')
    expect(Swal.getCancelButton().nextElementSibling.nextElementSibling.innerText).to.equal('OK')
  })
})

describe('API', () => {
  it('properties of `Swal` class are consistent', (done) => {
    const assertConsistent = (postfix) => {
      const currentSwalPropNames = Object.keys(Swal)
      const missingProps = currentSwalPropNames.filter((key) => !currentSwalPropNames.includes(key))
      expect(missingProps.length).to.equal(0, `# of missing properties ${postfix}`)
      expect(missingProps.join(',')).to.equal('', `missing property names ${postfix}`)
    }
    assertConsistent('before first swal')
    Swal.fire({
      title: 'test',
      didOpen: () => {
        assertConsistent('after opening first swal')
        Swal.clickConfirm()
      },
    }).then(() => {
      assertConsistent('after closing first swal')
      done()
    })
  })

  it('ways to instantiate', () => {
    expect(new Swal('foo') instanceof Swal).to.equal(true)
    expect(Swal.fire('foo') instanceof Swal).to.equal(true)
  })

  it('instance properties and methods', () => {
    const params = { input: 'text', inputValue: 'foo' }
    const swal = Swal.fire(params)
    expect(Object.keys(swal)).contain.members(['params'])
    expect(swal.params).to.be.eql(params)
    expect(swal.getInput().value).to.equal('foo')
  })

  it('extending swal', (done) => {
    const MySwal = class extends Swal {
      static argsToParams(args) {
        expect(args).to.be.eql(['arg'])
        return { title: 'title' }
      }

      _main(params) {
        expect(params).to.be.eql({ title: 'title' })
        return super
          ._main({
            input: 'text',
            inputValue: 'inputValue',
            didOpen: () => MySwal.clickConfirm(),
          })
          .then((result) => {
            expect(result).to.be.eql({
              value: 'inputValue',
              isConfirmed: true,
              isDenied: false,
              isDismissed: false,
            })
            return 'result'
          })
      }
    }
    MySwal.fire('arg').then((result) => {
      expect(result).to.equal('result')
      done()
    })
  })
})

describe('bindClickHandler', () => {
  it('bindClickHandler', () => {
    SwalWithoutAnimation.bindClickHandler()
    SwalWithoutAnimation.mixin({
      toast: true,
    }).bindClickHandler('data-swal-toast-template')

    const template = document.createElement('template')
    template.id = 'my-template-for-declarative-triggering'
    template.innerHTML = '<swal-title>Are you sure?</swal-title>'
    document.body.appendChild(template)

    const buttonTriggerPopup = document.createElement('button')
    buttonTriggerPopup.setAttribute('data-swal-template', '#my-template-for-declarative-triggering')
    document.body.appendChild(buttonTriggerPopup)

    const buttonTriggerToast = document.createElement('button')
    buttonTriggerToast.setAttribute('data-swal-toast-template', '#my-template-for-declarative-triggering')
    const imgInsideButtonTriggerToast = document.createElement('img')
    imgInsideButtonTriggerToast.src = 'https://sweetalert2.github.io/images/SweetAlert2.png'
    buttonTriggerToast.appendChild(imgInsideButtonTriggerToast)
    document.body.appendChild(buttonTriggerToast)

    buttonTriggerPopup.click()
    expect(Swal.isVisible()).to.equal(true)
    expect(Swal.getPopup().classList.contains('swal2-toast')).to.equal(false)
    expect(Swal.getTitle().innerHTML).to.equal('Are you sure?')

    Swal.close()
    imgInsideButtonTriggerToast.click()
    expect(Swal.isVisible()).to.equal(true)
    expect(Swal.getPopup().classList.contains('swal2-toast')).to.equal(true)
    expect(Swal.getTitle().innerHTML).to.equal('Are you sure?')

    document.body.removeChild(buttonTriggerPopup)
    document.body.removeChild(buttonTriggerToast)
  })
})
