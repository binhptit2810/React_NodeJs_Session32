interface User {
  email: string;
  password: string;
}

const initialState: User = {
  email: "",
  password: "",
};

export default function authReducer(state = initialState, action: any) {
  switch (action.type) {
    case "REGISTER":
      return {
        ...state,
        email: action.payload.email,
        password: action.payload.password,
      };
    default:
      return state;
  }
}
export const register = (email: string, password: string) => ({
  type: "REGISTER",
  payload: { email, password },
});
