import React, { useState } from 'react';
import Sidebar from './components/sidebar/Sidebar.jsx';
import Main from "./components/main/Main.jsx";

const App = () => {
    const [lastPrompt, setLastPrompt] = useState("");

    return (
        <>
            <Sidebar lastPrompt={lastPrompt} />
            <Main setLastPrompt={setLastPrompt} />
        </>
    );
};

export default App;
