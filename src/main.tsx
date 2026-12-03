import CountDown from './CountDown.tsx'
import Background from './components/Background.tsx'
import Navbar from './components/Navbar.tsx'
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { useState } from "react";


//import { data } from './data.json'
const [selectedMock, setSelectedMock] = useState<number>();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={
        <>
        <Navbar CenteredItems={
        // todo}></Navbar>
      <Background>
        <div className="flex flex-row items-center h-screen">
          <CountDown date={selectedMock} />
        </div>
      </Background>
        </>
      } />
    </Routes>
  </BrowserRouter>,
);

/*
<Navbar CenteredItems={
        data.map((subject) => (
          
        ))
      }/>
*/