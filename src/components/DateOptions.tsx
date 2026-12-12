import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import data from "../data.json";
import type { SubjectInData } from "@/helpers/types";
import { NavLink } from "react-router";

export default function DateOptions() {
  // get the dates from json file by reading key 'data'
  // list of objects
  const subjects = data.data;

  /* ok what do we need to do
    we need to loop over subjects
    check what papers thye have
    THEN set the state to the date of those new papers
    ok
    */

  return (
    <>
      {subjects.map((subject: SubjectInData, index: number) => {
        const papers = [
          { num: 1, date: subject.paperOne },
          { num: 2, date: subject.paperTwo },
          { num: 3, date: subject.paperThree },
          { num: 4, date: subject.paperFour },
        ].filter((p) => Boolean(p.date));

        return (
          <DropdownMenu key={subject.name}>
            <DropdownMenuTrigger
              render={
                <button className="text-foreground hover:text-sky-500">
                  {subject.name}
                </button>
              }
            />
            <DropdownMenuContent>
              <DropdownMenuGroup>
                {papers.map((paper) => (
                  <DropdownMenuItem
                    key={paper.num}
                    className="focus:text-sky-500"
                    render={
                      <NavLink
                        to={`/${index}/${paper.num}`}
                        className="w-full h-full"
                      />
                    }
                  >
                    Paper {paper.num}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      })}
    </>
  );
}
