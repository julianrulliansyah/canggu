import type { JSX }        from 'react'
import type * as Component from '@/components/typography/types'

import { Native } from '@/components/native'
import { cn }     from '@/utilities/class'

const classes = cn('scroll-m-20 font-sans leading-normal font-normal tracking-normal text-foreground antialiased')

export function Heading1({ className, ...property }: Component.Heading): JSX.Element {
	return <Native.H1 className={cn(classes, 'text-4xl', className)} {...property} />
}

export function Heading2({ className, ...property }: Component.Heading): JSX.Element {
	return <Native.H2 className={cn(classes, 'text-3xl', className)} {...property} />
}

export function Heading3({ className, ...property }: Component.Heading): JSX.Element {
	return <Native.H3 className={cn(classes, 'text-2xl', className)} {...property} />
}

export function Heading4({ className, ...property }: Component.Heading): JSX.Element {
	return <Native.H4 className={cn(classes, 'text-xl', className)} {...property} />
}

export function Heading5({ className, ...property }: Component.Heading): JSX.Element {
	return <Native.H5 className={cn(classes, 'text-lg', className)} {...property} />
}

export function Heading6({ className, ...property }: Component.Heading): JSX.Element {
	return <Native.H6 className={cn(classes, className)} {...property} />
}

export function Paragraph({ className, ...property }: Component.Paragraph): JSX.Element {
	return <Native.Paragraph className={cn(classes, 'text-base', className)} {...property} />
}

export function Small({ className, ...property }: Component.Small): JSX.Element {
	return <Native.Small className={cn(classes, 'text-sm', className)} {...property} />
}

export function ExtraSmall({ className, ...property }: Component.Small): JSX.Element {
	return <Native.Small className={cn(classes, 'text-xs', className)} {...property} />
}
