import DateOptions from "#components/DateOptions";
import DateSetter from "#components/DateSetter";
import { useState } from "react";
import CountDown from "./components/CountDown.tsx";
import Navbar from "./components/Navbar.tsx";
import { dateObjectToMs } from "./helpers/helpers.ts";


export default function App() {
  const [selectedDate, setSelectedDate] = useState<number>(
    dateObjectToMs(new Date(2027, 0, 10, 8)),
  );
  const [selectedExam, setSelectedExam] = useState<string>(
    "First mock (English language paper 1)",
  );
  const [now, setNow] = useState<number>(() => Date.now());

  return (
    <>
      <Navbar CenteredItems={<DateOptions />} />
      <DateSetter setExam={setSelectedExam} setDate={setSelectedDate} />
      <div className="flex flex-col justify-center flex-1 items-center">
        <div className="flex flex-row items-center">
          <CountDown date={selectedDate} now={now} setNow={setNow} />
        </div>
        <p className="text-5xl mt-5 text-center">
          {`Left until ${selectedExam} !`}
        </p>
        <p className="text-2xl">(For year 11 IGCSE Mocks)</p>
        <p>
          Created by <b>Omar Manzary</b>
        </p>
      </div>
    </>
  );
}
