import { BOOKINGCOUNT, LOGOUT } from "./actions";

const initialState = {
  count: 0,
  list: [],
};

const bookingReducer = (state = initialState, action) => {
  switch (action.type) {
    case BOOKINGCOUNT: {
      const { count, bookings } = action.payload ?? {};
      return {
        ...state,
        count: typeof count === "number" ? count : state.count,
        list: Array.isArray(bookings) ? bookings : state.list,
      };
    }
    case LOGOUT:
      return initialState;
    default:
      return state;
  }
};

export default bookingReducer;