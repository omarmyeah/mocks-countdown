import CountDown from "./components/CountDown.tsx";
import Background from "./components/Background.tsx";
import Navbar from "./components/Navbar.tsx";
import ReactDOM from "react-dom/client";
import { StrictMode, useState } from "react";
import DateOptions from "#components/DateOptions";
import { dateObjectToMs } from "./helpers/helpers.ts";

//import { data } from './data.json'

export interface Subject {
  name: string;
  paper: number;
}

function App() {
  const [selectedMock, setSelectedMock] = useState<number>(
    dateObjectToMs(new Date(2027, 0, 10, 8)),
  );
  const [selectedSubject, setSelectedSubject] = useState<Subject>({
    name: "First mock",
    paper: 0,
  });

  return (
    <>
      <Background>
        <Navbar
          CenteredItems={
            <DateOptions
              setDate={setSelectedMock}
              setSubject={setSelectedSubject}
            />
          }
        />
        <div className="flex flex-col justify-center flex-1 items-center">
          <div className="flex flex-row items-center">
            <CountDown date={selectedMock} />
          </div>
          <p className="text-5xl mt-5">
            {`Left until ${selectedSubject.name} ` +
              (selectedSubject.paper ? `paper ${selectedSubject.paper}!` : "!")}
          </p>
          <p className="text-2xl">(For year 11 IGCSE Mocks)</p>
          <p>
            Created by <span className="text-red-400">Omar Manzary</span>
          </p>
        </div>
      </Background>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
