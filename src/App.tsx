import sprite from "./sprite.svg?raw";

function App() {
    return (
        <>
            <div dangerouslySetInnerHTML={{ __html: sprite }} style={{ display: "none" }} />
        </>
    );
}

export default App;
