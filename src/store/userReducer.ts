interface UserProfile {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
}

const initialState: UserProfile = {
  id: 1,
  userName: "Nguyen Van Nam",
  gender: "Nam",
  dateBirth: "20/03/2023",
  address: "Thanh Xuan, Ha Noi",
};

export default function userReducer(state = initialState, action: any) {
  switch (action.type) {
    default:
      return state;
  }
}
