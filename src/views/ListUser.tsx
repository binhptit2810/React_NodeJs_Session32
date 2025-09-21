import { useSelector } from "react-redux";
import type { RootState } from "../store";

export default function ListUser() {
    const users = useSelector((state: RootState) => state.users);

    return (
        <div style={{ margin: 20 }}>
            <h2>Danh sach User</h2>
            <table border={1} cellPadding={10} style={{ borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Ten</th>
                        <th>Gioi tinh</th>
                        <th>Ngay sinh</th>
                        <th>Dia chi</th>
                        <th>Chuc nang</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.userName}</td>
                            <td>{user.gender}</td>
                            <td>{user.dateBirth}</td>
                            <td>{user.address}</td>
                            <td>
                                <button>Sua</button>
                                <button>Xoa</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
