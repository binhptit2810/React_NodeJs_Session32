import { useSelector } from "react-redux";
import type { RootState } from "../store";

export default function Profile() {
    const user = useSelector((state: RootState) => state.profile);

    return (
        <div style={{ margin: 20 }}>
            <h2>Thong tin ca nhan</h2>
            <p>Id: {user.id}</p>
            <p>Ho va ten: {user.userName}</p>
            <p>Gioi tinh: {user.gender}</p>
            <p>Ngay sinh: {user.dateBirth}</p>
            <p>Dia chi: {user.address}</p>
        </div>
    );
}
