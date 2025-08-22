import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../redux/Actions';

function Counter() {
    const count = useSelector((state) => state.count);
    const dispatch = useDispatch();

    return (
        <div>
            <p>Count : {count}</p>
            <button onClick={() => dispatch(increment())}>Increment +</button>
            <button onClick={() => dispatch(decrement())}>Dicrement -</button>
        </div>
    );
};

export default Counter