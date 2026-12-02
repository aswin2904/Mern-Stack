
import axios from 'axios';
import React, { useEffect, useState } from 'react';

const Props = ({ data }) => {

    // useState
    const [number, setnumber] = useState(0);
    const [users, setUsers] = useState([]);

    // Increment
    const increment = () => {
        setnumber((currentNumber) => currentNumber + 1);
    };

    // Decrement
    const decrement = () => {
        setnumber((currentNumber) => currentNumber - 1);
    };

    // Reset
    const reset = () => {
        setnumber(0);
    };
    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then((response) => {
                setUsers(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    const displayData = data?.length
        ? data
        : users.map((user) => ({
            name: user.name,
            age: "N/A",
        }));

    return (
        <div>
            <h1>The number is: {number}</h1>

            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>

            {displayData.length ? (
                displayData.map((item) => (
                    <div key={`${item.name}-${item.age}`}>
                        <h1>Name: {item.name}</h1>
                        <h1>Age: {item.age}</h1>
                    </div>
                ))
            ) : (
                <h1>No user found...</h1>
            )}
        </div>
    );
};

export default Props;
