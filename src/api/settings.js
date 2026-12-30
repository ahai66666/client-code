import { settingsTree, defaultPreferences, assistantAccounts } from './mock/settings.js'

export { assistantAccounts }

export function createSettings() {
  return { tree: settingsTree, prefs: { ...defaultPreferences } }
}

export { readPreferences, savePreferences } from './mock/settings.js'
