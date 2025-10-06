import { createStore, compose } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import reducer from './reducer';

// ==============================|| REDUX - MAIN STORE ||============================== //
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['user', 'booking'],
};

const persistedReducer = persistReducer(persistConfig, reducer);

const composeEnhncer = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const store = createStore(persistedReducer, composeEnhncer());
const persister = persistStore(store);

export { store, persister };
