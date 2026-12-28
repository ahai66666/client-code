import { norm, themes, local, css, weights, familyKey } from './mock/compose-fonts.js'

export function getComposeFonts() {
  return { fonts: [...themes, ...local], themes, local, norm, css, weights, familyKey }
}
