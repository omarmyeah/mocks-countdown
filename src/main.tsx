import CountDown from './components/CountDown.tsx'
import Background from './components/Background.tsx'
import Navbar from './components/Navbar.tsx'
import ReactDOM from "react-dom/client";
import { StrictMode, useState } from "react";
import DateOptions from '#components/DateOptions';
import { dateObjectToMs } from './helpers.ts';

//import { data } from './data.json'

function App() {
  const [selectedMock, setSelectedMock] = useState<number>(
    dateObjectToMs(new Date(2027, 0, 10, 8))
  );

  return (
    <>
      <Navbar CenteredItems={<DateOptions setDate={setSelectedMock} />} />
      <Background>
        <div className="flex flex-row items-center h-screen">
          <CountDown date={selectedMock} />
        </div>
      </Background>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);