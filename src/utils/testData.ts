export const Users = {
  standard: {
    username: process.env.STANDARD_USER || 'standard_user',
    password: process.env.USER_PASSWORD || 'secret_sauce',
  },
  lockedOut: {
    username: process.env.LOCKED_USER || 'locked_out_user',
    password: process.env.USER_PASSWORD || 'secret_sauce',
  },
} as const;

export const CheckoutCustomer = {
  firstName: 'Karuna',
  lastName: 'Lingham',
  postalCode: 'E14 5HP',
} as const;
