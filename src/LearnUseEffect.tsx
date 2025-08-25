import { useEffect, useState } from "react";
import GridData from "./components/GridData";

interface ITodos {
    userId: number,
    title: string,
    id: number,
    completed: boolean,
    isSelected: boolean
}

const LearnUseEffect = () => {
    const [data, setData] = useState<Array<ITodos>>([])
    const [isAllSelected, setIsAllSelected] = useState(false)
    const [isGrid, setIsGrid] = useState(false)
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then(response => response.json())
            .then(json => {
                setData(json.map((res: ITodos) => ({ ...res, isSelected: false })))
            })
    }, [])
    return <div style={{ margin: 10 }}>
        <button onClick={() => {
            if (isAllSelected) {
                const newArr = data.map((res) => ({ ...res, isSelected: false }))
                setData(newArr)
                setIsAllSelected(false)
            } else {
                const newArr = data.map((res) => ({ ...res, isSelected: true }))
                setData(newArr)
                setIsAllSelected(true)
            }

        }}>
            {isAllSelected ? "UnSelect" : "Select"} all
        </button>
        <button

            onClick={() => {

                const selectData = data.filter((res) => res.isSelected == true)
                console.log("selectData", selectData);
                selectData.forEach((selectedRes) => {
                    const foundIndex = data.findIndex((findRes) => findRes.id == selectedRes.id)
                    data.splice(foundIndex, 1)
                })
                setData([...data])
            }}
        >
            Delete {data.filter(res => res.isSelected == true).length} selected
        </button>

        <button
            onClick={() => {
                setIsGrid((old) => !old)
            }}
        >{isGrid ? "Change in table" : "Change in grid"}</button>
        {isGrid ? <div className="grid grid-cols-3 gap-2">
            {data.map((res) => <GridData {...res}/>)}
        </div> :
            <table border={1}>
                <tr>
                    <th>Select</th>
                    <th>user id</th>
                    <th>title</th>
                    <th>id</th>
                    <th>completed</th>
                </tr>
                {data.map((res, index) => <tr>
                    <td><input
                        type="checkbox"
                        checked={res.isSelected}
                        onChange={(e) => {
                            const oldData = data[index]
                            oldData.isSelected = e.target.checked;
                            data[index] = oldData
                            setData([...data])

                        }}

                    /></td>
                    <td>{res.userId}</td>
                    <td>{res.title}</td>
                    <td>{res.id}</td>
                    <td>{res.completed ? "Completed" : "Not completed"}</td>
                </tr>)}
            </table>
        }

    </div>

}
export default LearnUseEffect;