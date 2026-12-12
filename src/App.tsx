import { useState } from "react";
import DateOptions from "#components/DateOptions";
import { dateObjectToMs } from "./helpers/helpers.ts";
import CountDown from "./components/CountDown.tsx";
import Background from "./components/Background.tsx";
import Navbar from "./components/Navbar.tsx";
import DateSetter from "#components/DateSetter";

export default function App() {
  const [selectedDate, setSelectedDate] = useState<number>(
    dateObjectToMs(new Date(2027, 0, 10, 8)),
  );
  const [selectedExam, setSelectedExam] = useState<string>("First mock (English language paper 1)");

  return (
    <>
      <DateSetter setExam={setSelectedExam} setDate={setSelectedDate} />
      <Background>
        <Navbar
          CenteredItems={
            <DateOptions
              setDate={setSelectedDate}
              setSubject={setSelectedExam}
            />
          }
        />
        <div className="flex flex-col justify-center flex-1 items-center">
          <div className="flex flex-row items-center">
            <CountDown date={selectedDate} />
          </div>
          <p className="text-5xl mt-5">
            {`Left until ${selectedExam} !`}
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