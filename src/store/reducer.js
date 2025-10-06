import { combineReducers } from 'redux';

// reducer import
import authenticatedUserReducer from './authenticatedReducer';
import bookingReducer from './bookingReducer';

// ==============================|| COMBINE REDUCER ||============================== //

const reducer = combineReducers({
    user: authenticatedUserReducer,
    booking: bookingReducer,
});

const rootReducer = (state, action) => {
    if (action.type === 'LOGOUT') {
        return reducer(undefined, action);
    }
    return reducer(state, action);
};
export default rootReducer;
