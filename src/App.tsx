import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { Login } from "./login";
import { Quadro } from "./quadro";

function App() {
  return (
    <div className=" h-dvh w-full flex items-center justify-center bg-cover bg-no-repeat  bg-[url(D:\codigo\React\postV2\src\assets\post.jpg)]">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={ <Login/> } />
          <Route path="/quadro" element={ <Quadro/> } />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
