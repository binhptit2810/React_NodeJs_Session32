import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { changeCompany } from "../store/companyReducer";

export default function ChangeState() {
    const company = useSelector((state: RootState) => state.company);
    const dispatch = useDispatch();

    return (
        <div style={{ margin: 20 }}>
            <h2>{company}</h2>
            <button onClick={() => dispatch(changeCompany())}>Change state</button>
        </div>
    );
}
