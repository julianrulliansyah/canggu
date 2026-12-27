import type { CnFunction } from 'cn'

import { createCn } from 'cn/config'

import { primitive } from '@/utilities/class/primitive'

export const cn: CnFunction = createCn(primitive)
