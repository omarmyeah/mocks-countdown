import { useParams } from "react-router";
import jsonData from "../data.json";
import { dateStringToMs } from "@/helpers/helpers";
import { getPaperDate } from "@/helpers/helpers";
import { Navigate } from "react-router";
import { useLocation } from "react-router";

// this file is an ABOMINATION of code structure btw

interface DateSetterProps {
  setDate: React.Dispatch<React.SetStateAction<number>>;
  setExam: React.Dispatch<React.SetStateAction<string>>;
}

interface parseParamIntProps {
    val: string | undefined;
    max?: number;
    min?: number;
} 

const parseParamInt = ({val, max = Infinity, min = 0}: parseParamIntProps): number | null => {
    // if val is undefined return null, and if it doesnt meet the validation also.
    if (!val || !/^\d{1,3}$/.test(val)) {
        return null;
    }

    const processedVal = Number(val);

    return (min <= processedVal && processedVal <= max) ? processedVal : null;
}

export default function DateSetter({setDate, setExam}: DateSetterProps) {
    // todo: set the exam paper asw
    const location = useLocation();

    if (location.pathname == "/") {
        return null;
    }

    const { SubjectId, PaperNumber } = useParams();

    const subjectsArray = jsonData.data;

    const validatedSubjectNumber = parseParamInt({
        val: SubjectId, 
        max: subjectsArray.length - 1
    });

    const validatedPaperNumber = parseParamInt({
        val: PaperNumber, 
        max: 4,
        min: 1,
    }); 

    console.log(validatedSubjectNumber)

    // todo return some kind of 404 indicator
    if (validatedSubjectNumber === null || validatedPaperNumber === null) {
        return <Navigate to="/404" replace />;
    }

    const subject = subjectsArray[validatedSubjectNumber]

    // ok, what do we wanna do now.
    // we wanna like set the 1. date 2. subject +paper name eg `Econ paper 2`
    // we know the id's, so index into data.data
    // and convert 1 into .paperOne or 2 into .paperTwo etc.

    if (subject !== undefined && validatedPaperNumber) {
        const date = getPaperDate(
            subject,
            validatedPaperNumber,
        )

        date && setDate(dateStringToMs(date));
        setExam(`${subject.name} paper ${validatedPaperNumber}`);
    }

    return null;
}