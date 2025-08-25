import { useState } from "react";

const ArrayMap = () => {
    const [state, setState] = useState([
        {
            name: "John",
            age: "30",
            city: "New York"
        },
        {
            name: "Emma",
            age: "22",
            city: "San Francisco"
        }
    ])
    const [name, setName] = useState("");
    const [age, setAge] = useState("")
    const [city, setCity] = useState("")

    const [editIndex, setEditIndex] = useState(-1);

    const handleAddData = () => {

        const dummy = {
            name: name,
            age: age,
            city: city
        }

        state.push(dummy);
        setState([...state])
        setName("")
        setAge("")
        setCity("")
    }

    const handleDelete = (index: number) => {
        console.log("index", index);
        state.splice(index, 1)
        setState([...state])

    }

    const handleEdit = (res: any, index: number) => {
        setName(res.name)
        setAge(res.age)
        setCity(res.city)
        setEditIndex(index)
    }

    const handleUpdate = () => {
        if (editIndex == -1) {
            return
        }
        state.splice(editIndex, 1, {
            name: name,
            age: age,
            city: city
        })
        setState([...state])
        setName("")
        setAge("")
        setCity("")
        setEditIndex(-1);
    }

    return <div>
        <table border={1}>
            <tr>
                <td>Name</td>
                <td>Age</td>
                <td>City</td>
                <td>Delete</td>
                <td>Edit</td>
            </tr>
            {state.map((res, index) => <tr>
                <td>{res.name}</td>
                <td>{res.age}</td>
                <td>{res.city}</td>
                <td>
                    <button
                        onClick={() => handleDelete(index)}
                    >Delete</button>
                </td>
                <td><button onClick={() => handleEdit(res, index)}>Edit</button></td>
            </tr>)}
        </table>
        <br />
        <input
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
            value={name}
        />
        <input
            placeholder="Age"
            onChange={(e) => setAge(e.target.value)}
            value={age}
        />
        <input
            placeholder="City"
            onChange={(e) => setCity(e.target.value)}
            value={city}
        />

        {editIndex > -1 ?
            <button
                onClick={handleUpdate}>Update
            </button> : <button
                onClick={handleAddData}
            >
                Add data
            </button>
        }
    </div>
}

export default ArrayMap;