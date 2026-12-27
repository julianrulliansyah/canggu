import type { ComponentProps } from 'react'

export type Heading   = Readonly<ComponentProps<'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'>>
export type Paragraph = Readonly<ComponentProps<'p'>>
export type Small     = Readonly<ComponentProps<'small'>>
