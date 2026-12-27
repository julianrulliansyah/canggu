import type * as Component from '@/composites/sidebar/utilities/types'

export function width(identity: Component.SidebarUtilities['identity']): string {
	return String([ ...identity ].reduce((total: number, each: string): number => total + each.charCodeAt(0) * 17, 0) % 37 + 50) + '%'
}
