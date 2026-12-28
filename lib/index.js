export const name = 'dshm-optional-entry-fail-alpha3'

export function apply(ctx) {
  if (ctx.logger && typeof ctx.logger.warn === 'function') {
    ctx.logger.warn(`[${name}] negative control active: host side performs no graph rewrite`)
  }
}
