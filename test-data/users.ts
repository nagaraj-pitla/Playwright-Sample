import {env} from "../config/env"

export const users  = {
    standard: {
    username: 'standard_user',
    password: env.saucePassword,
  },
  lockedOut: {
    username: 'locked_out_user',
    password: env.saucePassword,
  },
  wrongPassword: {
    username: 'standard_user',
    password: 'wrong_password',
  },
};