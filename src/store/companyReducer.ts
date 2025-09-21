const initialState = "Rikkei Academy";
export default function companyReducer(state = initialState, action: any) {
  switch (action.type) {
    case "CHANGE_COMPANY":
      return "RikkeiSoft";
    default:
      return state;
  }
}
export const changeCompany = () => ({ type: "CHANGE_COMPANY" });
