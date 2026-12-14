import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import '../styles/Header.css'; // Make sure to create this CSS file!

function Header() {
    // We use a state to trigger the animations in sequence
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        //Trigger the logo animation as soon as the component mounts
        setAnimate(true);
    }, []);

    return (
        <header className="header-container">
            <div className="logo-wrapper">
                <h1
                    className={`logo-text ${animate ? 'animate-slide' : ''}`}
                    data-text="SneakedIn"
                >
                    SneakedIn
                </h1>
            </div>
            <Link to={'/home'}>HOME</Link>
            <Link to={'/add'}>ADD NEW SNEAKER</Link>
        </header>
    );
}

export default Header;