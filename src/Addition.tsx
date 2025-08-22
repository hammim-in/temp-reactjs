import { useState } from "react";

const Addition = () => {
    const [firstValue, setFirstValue] = useState("");
    const [secondValue, setSecondValue] = useState("");
    const [sum, setSum] = useState(0);

    const handleAddtionFun = () => {
        console.log("Addition is called");
        const x = Number(firstValue);
        const y = Number(secondValue);
        setSum(x + y)
    }
    const handleSubFun = () => {
        console.log("handleSubFun is called");
        const x = Number(firstValue);
        const y = Number(secondValue);
        setSum(x - y)
    }
    const handleMulFun = () => {
        console.log("handleMulFun is called");
        const x = Number(firstValue);
        const y = Number(secondValue);
        setSum(x * y)
    }

    return <div>
        <h1>Addtion started</h1>
        <form>
            <input
                placeholder="First value"
                onChange={(e) => {
                    let holdValue = e.target.value
                    setFirstValue(holdValue)
                }}

                value={firstValue}
            />
            <br />
            <input
                placeholder="Second value"
                onChange={(event) => {
                    setSecondValue(event.target.value)
                }}
            />
            <br />
            <button
                type="button"
                onClick={handleAddtionFun}>
                +
            </button>
            <button
                type="button"
                onClick={handleSubFun}>
                -
            </button>
            <button
                type="button"
                onClick={handleMulFun}>
                *
            </button>

            <br />
            <h1>Sub : {sum}</h1>
        </form>
        <h1>Addtion ended</h1>
    </div>
}
export default Addition