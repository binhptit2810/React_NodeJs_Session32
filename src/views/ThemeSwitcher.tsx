import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { toggleTheme } from "../store/themeReducer";

export default function ThemeSwitcher() {
    const theme = useSelector((state: RootState) => state.theme);
    const dispatch = useDispatch();

    const isDark = theme === "dark";

    return (
        <div
            style={{
                margin: 20,
                padding: 20,
                backgroundColor: isDark ? "black" : "white",
                color: isDark ? "white" : "black",
                borderRadius: 5,
            }}
        >
            <label>
                <input
                    type="checkbox"
                    checked={isDark}
                    onChange={() => dispatch(toggleTheme())}
                />
                {isDark ? "Tối" : "Sáng"}
            </label>
        </div>
    );
}
