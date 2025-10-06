import { LOGIN, LOGOUT, REGISTER } from "./actions";

export const loginSuccess = (user) => ({
  type: LOGIN,
  payload: { user },
});

export const registerSuccess = (user) => ({
  type: REGISTER,
  payload: { user },
});

export const logout = () => ({
  type: LOGOUT,
});