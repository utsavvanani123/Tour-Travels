import { LOGIN, LOGOUT, REGISTER } from "./actions";

const initialState = {
  isInitialized: false,
  isLoggedIn: false,
  user: null,
};

const accountReducer = (state = initialState, action) => {
  switch (action.type) {
    case REGISTER: {
      const { user } = action.payload;
      return {
        ...state,
        user,
      };
    }
    case LOGIN: {
      const { user } = action.payload;
      return {
        ...state,
        isLoggedIn: true,
        isInitialized: true,
        user,
      };
    }
    case LOGOUT: {
      return {
        ...state,
        isInitialized: true,
        isLoggedIn: false,
        user: null,
      };
    }
    default:
      return state;
  }
};

export default accountReducer;
