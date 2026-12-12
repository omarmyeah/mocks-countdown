export interface Subject {
  name: string;
  paper: number;
}

export interface SubjectInData {
  name: string;
  paperOne?: string;
  paperTwo?: string;
  paperThree?: string;
  paperFour?: string;
}

export interface nowHook {
  now: number;
  setNow: React.Dispatch<React.SetStateAction<number>>;
}
