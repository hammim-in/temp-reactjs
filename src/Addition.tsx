import { useState } from "react";

const Addition = () => {
    const [firstValue, setFirstValue] = useState("");
    const [secondValue, setSecondValue] = useState("");
    const [sum, setSum] = useState(0);
    const [resultText, setResultText] = useState("");

    const handleAddtionFun = () => {
        setResultText("Sum  : ")
        console.log("Addition is called");
        const x = Number(firstValue);
        const y = Number(secondValue);
        setSum(x + y)
    }
    const handleSubFun = () => {
        setResultText("Sub  : ")

        console.log("handleSubFun is called");
        const x = Number(firstValue);
        const y = Number(secondValue);
        setSum(x - y)
    }
    const handleMulFun = () => {
        setResultText("Mul  : ")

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
            <h1>{resultText} {sum}</h1>
        </form>
        <h1>Addtion ended</h1>
    </div>
}
export default Addition