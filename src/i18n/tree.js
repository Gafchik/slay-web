export const flattenMessages = (value, prefix = '') => {
  if (typeof value === 'string') return prefix ? [[prefix, value]] : []
  if (!value || typeof value !== 'object') return []

  return Object.entries(value).flatMap(([key, child]) => flattenMessages(child, prefix ? `${prefix}.${key}` : key))
}

export const unflattenMessages = (texts) => {
  const tree = {}

  for (const [path, value] of Object.entries(texts)) {
    const keys = path.split('.')
    let node = tree

    keys.slice(0, -1).forEach((key, index) => {
      if (!node[key] || typeof node[key] !== 'object') {
        node[key] = /^\d+$/.test(keys[index + 1]) ? [] : {}
      }
      node = node[key]
    })

    node[keys.at(-1)] = value
  }

  return tree
}
