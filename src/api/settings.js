import { settingsTree, defaultPreferences } from './mock/settings.js'

export function createSettings() {
  return { tree: settingsTree, prefs: { ...defaultPreferences } }
}
