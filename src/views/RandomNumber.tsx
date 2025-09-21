
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { addRandom } from "../store/randomReducer";

export default function RandomNumber() {
    const numbers = useSelector((state: RootState) => state.randomNumbers);
    const dispatch = useDispatch();

    const handleClick = () => {
        const newNumber = Math.floor(Math.random() * 100);
        dispatch(addRandom(newNumber));
    };

    return (
        <div style={{ margin: 20 }}>
            <h2>Random Number</h2>
            <p>[{numbers.join(", ")}]</p>
            <button onClick={handleClick}>Generate Random Number</button>
        </div>
    );
}
