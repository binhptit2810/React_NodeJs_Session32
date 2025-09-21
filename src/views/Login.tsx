import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { login } from "../store/loginReducer";
export default function Login() {
    const auth = useSelector((state: RootState) => state.auth);
    const loginInfo = useSelector((state: RootState) => state.login);
    const dispatch = useDispatch();
    const [email, setEmail] = useState(auth.email || "");
    const [password, setPassword] = useState(auth.password || "");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(login(email));
        alert("Đăng nhập thành công!");
        console.log("Thông tin đăng nhập:", email);
    };
    return (
        <div style={{ margin: 20, padding: 20, border: "1px solid #ccc", width: 250 }}>
            <h3>Đăng nhập</h3>
            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Nhập email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: "100%", marginBottom: 10 }}
                    required
                />
                <input
                    type="password"
                    placeholder="Nhập mật khẩu..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ width: "100%", marginBottom: 10 }}
                    required
                />
                <button type="submit" style={{ width: "100%" }}>
                    Đăng nhập
                </button>
            </form>
        </div>
    );
}
