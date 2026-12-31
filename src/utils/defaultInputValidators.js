/**
 * @param {string} string
 * @returns {boolean}
 */
const isHttpUrl = (string) => {
  // The URL constructor alone would accept `http:example.com`, and in Chromium also a space in the host.
  // `<`, `>` and `"` can be rejected too, because browsers percent-encode them in links.
  if (!/^https?:\/\/[^\s<>"]+$/i.test(string)) {
    return false
  }
  try {
    new URL(string)
    return true
  } catch {
    return false
  }
}

export default {
  /**
   * @param {string} string
   * @param {string} [validationMessage]
   * @returns {Promise<string | void>}
   */
  email: (string, validationMessage) => {
    return /^[a-zA-Z0-9+_'-]+(?:\.[a-zA-Z0-9+_'-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(
      string
    )
      ? Promise.resolve()
      : Promise.resolve(validationMessage || 'Invalid email address')
  },
  /**
   * @param {string} string
   * @param {string} [validationMessage]
   * @returns {Promise<string | void>}
   */
  url: (string, validationMessage) => {
    return isHttpUrl(string) ? Promise.resolve() : Promise.resolve(validationMessage || 'Invalid URL')
  },
}
