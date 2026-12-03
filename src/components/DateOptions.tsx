import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import data from "../data.json"
import { dateStringToMs } from "@/helpers";

interface DateOptionsProps {
    setDate: React.Dispatch<React.SetStateAction<number>>;
}

export default function DateOptions({setDate}: DateOptionsProps) {
    // get the dates from json file by reading key 'data' 
    // list of objects
    const subjects = data.data

    /* ok what do we need to do
    we need to loop over subjects
    check what papers thye have
    THEN set the state to the date of those new papers
    ok
    */

    return (
        <>
        {subjects.map((subject) => (
        <DropdownMenu key={subject.name}>
        <DropdownMenuTrigger 
        render={
        <button className='text-foreground'>
            {subject.name}
        </button>
        }/>
        <DropdownMenuContent>
            <DropdownMenuGroup>
            <DropdownMenuItem>
                <button 
                onClick={() => setDate(dateStringToMs(subject.paperOne))}>
                Paper 1
                </button>
            </DropdownMenuItem>
            <DropdownMenuItem>
                <button 
                onClick={() => setDate(dateStringToMs(subject.paperTwo))}>
                Paper 2
                </button>
            </DropdownMenuItem>
            {subject.paperThree && (<DropdownMenuItem>
                <button 
                onClick={() => setDate(dateStringToMs(subject.paperThree))}>
                Paper 3
                </button>
            </DropdownMenuItem>)}
            {subject.paperFour && (<DropdownMenuItem>
                <button 
                onClick={() => setDate(dateStringToMs(subject.paperFour))}>
                Paper 4
                </button>
            </DropdownMenuItem>)
            }
            </DropdownMenuGroup>
        </DropdownMenuContent>
        </DropdownMenu>
        ))}
      </>
    );
}