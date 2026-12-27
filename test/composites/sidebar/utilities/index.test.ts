import { describe, expect, test } from 'bun:test'

import { width } from '@/composites/sidebar/utilities'

const identity = Array.from({ length : 32 }, (_: unknown, index: number): string => '_R_' + index.toString(32) + 'lb_')

describe('width()', (): void => {
	test('remains between half and nine tenths of the row for every identity', (): void => {
		expect(identity.map((each: string): number => Number.parseInt(width(each), 10)).every((each: number): boolean => each >= 50 && each < 90)).toBe(true)
	})

	test('returns distinct widths for identities standing beside one another', (): void => {
		expect(identity.slice(1).every((each: string, index: number): boolean => !(width(each) === width(identity[index] ?? '')))).toBe(true)
	})

	test('returns the same width upon every call bearing the same identity', (): void => {
		expect(identity.map(width)).toEqual(identity.map(width))
	})
})
