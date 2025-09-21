const initialState: number[] = [];

export default function randomReducer(state = initialState, action: any) {
  switch (action.type) {
    case "ADD_RANDOM":
      return [...state, action.payload];
    default:
      return state;
  }
}
export const addRandom = (num: number) => ({
  type: "ADD_RANDOM",
  payload: num,
});
