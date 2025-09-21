import { createStore, combineReducers } from "redux";
import userReducer from "./userReducer";
import userListReducer from "./userListReducer";
import counterReducer from "./counterReducer";
import randomReducer from "./randomReducer";
import companyReducer from "./companyReducer";
import themeReducer from "./themeReducer";
import authReducer from "./authReducer";
import loginReducer from "./loginReducer";

const rootReducer = combineReducers({
  profile: userReducer,
  users: userListReducer,
  counter: counterReducer,
  randomNumbers: randomReducer,
  company: companyReducer,
  theme: themeReducer,
  auth: authReducer,
  login: loginReducer,
});

const store = createStore(rootReducer);

export type RootState = ReturnType<typeof rootReducer>;
export default store;
