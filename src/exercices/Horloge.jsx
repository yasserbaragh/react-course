import { useState, useEffect, useRef } from 'react';

export function Horloge() {
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false);

    const toggle = () => setIsActive(!isActive);
    const reset = () => {
        setIsActive(false);
        setSeconds(0);
    };

    useEffect(() => {
        let a
        if (isActive) {
            a = setInterval(() => {
                setSeconds(s => s + 1);
            }, 1000);
        } else {
            clearInterval(a);
        }
        return () => clearInterval(a);
    }, [isActive]);

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc' }}>
            <h1>{seconds}s</h1>
            <button onClick={toggle}>{isActive ? 'Pause' : 'Start'}</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}