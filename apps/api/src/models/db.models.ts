import type { Scalars } from '@prisma/orm-postgres/components/runtime';
import type { Models } from '../prisma/contract.js'

export type UserModel = Scalars<Models.public_user>;
export type CategoryModel = Scalars<Models.public_category>;
export type OrderModel = Scalars<Models.public_order>;
export type OrderItemModel = Scalars<Models.public_order_item>;
export type PaymentEventModel = Scalars<Models.public_payment_event>;
export type ProductModel = Scalars<Models.public_product>;
