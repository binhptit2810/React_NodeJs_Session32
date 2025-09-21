interface LoginState {
  email: string;
  isLoggedIn: boolean;
}

const initialState: LoginState = {
  email: "",
  isLoggedIn: false,
};

export default function loginReducer(state = initialState, action: any) {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        email: action.payload.email,
        isLoggedIn: true,
      };
    case "LOGOUT":
      return {
        ...state,
        email: "",
        isLoggedIn: false,
      };
    default:
      return state;
  }
}
export const login = (email: string) => ({
  type: "LOGIN",
  payload: { email },
});

export const logout = () => ({ type: "LOGOUT" });
