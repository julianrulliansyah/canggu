import type { ConfigExtension } from 'cn/config'

import { validators } from 'cn/config'

export const primitive: ConfigExtension = { extend : { theme : { animate : [ validators.isAnyNonArbitrary ], aspect : [ validators.isAnyNonArbitrary ], blur : [ validators.isAnyNonArbitrary ], breakpoint : [ validators.isAnyNonArbitrary ], container : [ validators.isAnyNonArbitrary ], ease : [ validators.isAnyNonArbitrary ], leading : [ validators.isAnyNonArbitrary ], perspective : [ validators.isAnyNonArbitrary ], radius : [ validators.isAnyNonArbitrary ], shadow : [ 'sidebar-active', 'sidebar-inset' ], spacing : [ validators.isAnyNonArbitrary ], text : [ 'menu' ], tracking : [ validators.isAnyNonArbitrary ] } } }
