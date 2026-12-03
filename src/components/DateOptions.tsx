import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { NavLink } from "react-router";
import data from "../data.json"
import { dateStringToMs } from "@/helpers";

export default function DateOptions(
    setDate: React.Dispatch<React.SetStateAction<number>>,
    jsonContents = data,
) {
    // get the dates from json file by reading key 'data' 
    // list of objects
    const subjects = jsonContents.data

    /* ok what do we need to do
    we need to loop over subjects
    check what papers thye have
    THEN set the state to the date of those new papers
    ok
    */

    return (
        <>
        {subjects.map((subject) => (
            <DropdownMenu>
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
                subject.paperThree && (<DropdownMenuItem>
                    <button 
                    onClick={() => setDate(dateStringToMs(subject.paperThree))}>
                    Paper 3
                    </button>
                </DropdownMenuItem>)
                subject.paperFour && (<DropdownMenuItem>
                    <button 
                    onClick={() => setDate(dateStringToMs(subject.paperFour))}>
                    Paper 4
                    </button>
                </DropdownMenuItem>)

                </DropdownMenuGroup>
            </DropdownMenuContent>
            </DropdownMenu>
        ))}
        <DropdownMenu>
          <DropdownMenuTrigger render={<button className='text-foreground'>Biology</button>} />
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <NavLink className="" to='/biology/1'>Paper 1</NavLink>
              </DropdownMenuItem>
              
              <DropdownMenuItem>
                <NavLink className="" to='/biology/2'>Paper 2</NavLink>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </>
    );
}