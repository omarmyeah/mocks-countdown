import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import data from "../data.json"
import { dateStringToMs } from "@/helpers";
import type { Subject } from "@/main";

interface DateOptionsProps {
    setDate: React.Dispatch<React.SetStateAction<number>>;
    setSubject: React.Dispatch<React.SetStateAction<Subject>>
}

interface SubjectInData {
    name: string
    paperOne?: string
    paperTwo?: string
    paperThree?: string
    paperFour?: string
}

export default function DateOptions({setDate, setSubject}: DateOptionsProps) {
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
        {subjects.map((subject: SubjectInData) => {
        const papers = [
          { num: 1, date: subject.paperOne },
          { num: 2, date: subject.paperTwo },
          { num: 3, date: subject.paperThree },
          { num: 4, date: subject.paperFour },
        ].filter((p) => Boolean(p.date))

        return (
        <DropdownMenu key={subject.name}>
        <DropdownMenuTrigger 
        render={
        <button className='text-foreground hover:text-sky-500'>
            {subject.name}
        </button>
        }/>
        <DropdownMenuContent>
            <DropdownMenuGroup>
                {papers.map((paper) => (
                    <DropdownMenuItem
                        onClick={() => {
                            setDate(dateStringToMs(paper.date))
                            setSubject({
                                name: subject.name,
                                paper: paper.num,
                            })
                        }}
                        className="focus:text-sky-500"
                        >
                        Paper {paper.num}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuGroup>
        </DropdownMenuContent>
        </DropdownMenu>
        )})}
        </>
    );
}