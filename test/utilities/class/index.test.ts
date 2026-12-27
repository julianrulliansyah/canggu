import { readFileSync } from 'node:fs'

import { Glob }                          from 'bun'
import { describe, expect, test }        from 'bun:test'
import { compileToSource, mergeConfigs } from 'cn/compiler'
import { defaultConfig }                 from 'cn/config'
import { createCn }                      from 'cn/engine'

import { cn }        from '@/utilities/class'
import { primitive } from '@/utilities/class/primitive'

describe('cn()', (): void => {
	test('keeps every utility of the theme when no later class conflicts', (): void => {
		expect(cn('h-control-md', 'w-full')).toBe('h-control-md w-full')
	})

	test('merges every utility of Tailwind exactly as tailwind-merge does', (): void => {
		expect(cn('px-2 py-1', 'p-3')).toBe('p-3')
		expect(cn('text-sm', 'text-base')).toBe('text-base')
	})

	test('replaces every utility of the theme with the later class of the same property', (): void => {
		expect(cn('h-control-md', 'h-8')).toBe('h-8')
		expect(cn('size-control-md', 'size-auto')).toBe('size-auto')
		expect(cn('min-h-textarea', 'min-h-4')).toBe('min-h-4')
		expect(cn('size-check', 'size-6')).toBe('size-6')
		expect(cn('shadow-xs', 'shadow-sidebar-inset')).toBe('shadow-sidebar-inset')
	})

	test('replaces every utility whose name the library never declares with the later class of the same property', (): void => {
		expect(cn('p-4', 'p-gutter')).toBe('p-gutter')
		expect(cn('rounded-card', 'rounded-lg')).toBe('rounded-lg')
		expect(cn('max-w-md', 'max-w-page')).toBe('max-w-page')
	})

	test('yields identical classes whether tables are compiled at build or upon first call', async (): Promise<void> => {
		const merge   = createCn((await import('data:text/javascript' + ',' + encodeURIComponent(compileToSource(mergeConfigs(defaultConfig(), primitive))))).default)
		const classes = [ ...new Glob('src/**/*.tsx').scanSync() ].flatMap((path: string): string[] => [ ...readFileSync(path, 'utf8').matchAll(/'([^'\n]+)'/g) ].map((each: RegExpExecArray): string => each[1] ?? ''))

		expect(classes.length).toBeGreaterThan(0)
		expect(classes.map((each: string, index: number): string => merge(each, classes[index + 1]))).toEqual(classes.map((each: string, index: number): string => cn(each, classes[index + 1])))
	})
})
