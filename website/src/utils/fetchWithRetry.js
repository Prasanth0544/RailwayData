/**
 * Fetches a URL, retrying once on failure before throwing.
 * @param {string} url
 * @param {number} retries - number of retry attempts (default 1)
 * @param {number} delayMs - wait before retry in ms (default 600)
 */
export async function fetchWithRetry(url, retries = 1, delayMs = 600) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return res
    } catch (err) {
      if (attempt < retries) {
        await new Promise(r => setTimeout(r, delayMs))
      } else {
        throw err
      }
    }
  }
}
