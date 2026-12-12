import type { SubjectInData } from "@/helpers/types";

export const dateObjectToMs = (dateObject: Date): number =>
  dateObject.getTime();

export const dateStringToMs = (dateString: string | undefined): number => {
  if (!dateString) return Date.now();
  return new Date(dateString).getTime();
};

export const getPaperDate = (
  subject: SubjectInData,
  paperNumber: number,
): string | undefined => {
  const paperMap: Record<number, SubjectInData["paperOne"]> = {
    1: subject.paperOne,
    2: subject.paperTwo,
    3: subject.paperThree,
    4: subject.paperFour,
  };

  return paperMap[paperNumber];
};
