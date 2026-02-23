import { useState } from 'react';

export const useGreeting = () => {
    const [name, setName] = useState("");
    const [greeting, setGreeting] = useState("Hello World");
    const [shoot, setShoot] = useState(false);

    const handleGreetingUpdate = (newName: string) => {
        setName(newName);
        setGreeting(`Hello World ${newName}`);
        setShoot(false);
        // Use a small timeout to re-trigger the animation
        setTimeout(() => {
            setShoot(true);
        }, 10);
    };

    return {
        name,
        setName,
        greeting,
        shoot,
        handleGreetingUpdate
    };
};
