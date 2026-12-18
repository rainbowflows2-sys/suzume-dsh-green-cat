/**
 * Host half of the green-cat bundle.
 *
 * The customization itself runs in the browser (theme tokens plus the sidebar
 * brand slots); this entry owns the live on/off preference so it appears in
 * Settings → General and survives a restart.
 *
 * @module @local/suzume-dsh-green-cat
 */

import Schema from './vendor/schemastery.mjs'

/** Live switch for the green-cat interface. */
export const Config = Schema.object({
  enabled: Schema.boolean().default(true).volatile(),
})

/** Nothing to wire on the Host side; the Client half reads the same preference. */
export function apply() {}
