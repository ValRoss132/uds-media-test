import sprite from "./sprite.svg?raw";

import { CardList } from "./components/CardList";

function App() {
    return (
        <>
            <div dangerouslySetInnerHTML={{ __html: sprite }} style={{ display: "none" }} />
            <CardList />
        </>
    );
}

export default App;
