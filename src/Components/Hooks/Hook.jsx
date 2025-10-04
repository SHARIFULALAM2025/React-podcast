import { useState } from "react"

const useCustomHook = (preventValue) => {
    const [Field, setField] = useState(preventValue);
    const handel = (e) => {
        setField(e.target.value)

    };
    return [Field,handel]
}
export default useCustomHook