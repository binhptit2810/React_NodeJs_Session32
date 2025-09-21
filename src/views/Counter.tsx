
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { increment, decrement } from "../store/counterReducer";

export default function Counter() {
    const counter = useSelector((state: RootState) => state.counter);
    const dispatch = useDispatch();

    return (
        <div style={{ margin: 20 }}>
            <h2>Counter Example</h2>
            <p>Gia tri hien tai: {counter}</p>
            <button onClick={() => dispatch(increment())}>Tang</button>
            <button onClick={() => dispatch(decrement())}>Giam</button>
        </div>
    );
}
