import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { register } from "../store/authReducer";
import Login from "./Login"

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isRegistered, setIsRegistered] = useState(false);
    const dispatch = useDispatch();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(register(email, password));
        setIsRegistered(true);
    };
    if (isRegistered) {
        return <Login />;
    }

    return (
        <div style={{ margin: 20, padding: 20, border: "1px solid #ccc", width: 250 }}>
            <h3>Đăng ký</h3>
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
                    Đăng ký
                </button>
            </form>
        </div>
    );
}
