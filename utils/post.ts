const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: '\'', nbsp: ' ', hellip: '…',
}

// WordPress の rendered（HTML）をプレーンテキストにする
export const toPlainText = (html = '') =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (match, dec, hex, name) => {
      if (name) return ENTITIES[name] ?? match
      return String.fromCodePoint(dec ? Number(dec) : parseInt(hex, 16))
    })
    .trim()

// 2026-10-24T09:00:00 -> 2026.10.24
export const formatDate = (date: string) => date.slice(0, 10).replaceAll('-', '.')
