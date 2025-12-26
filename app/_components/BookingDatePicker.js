import { DayPicker, getDefaultClassNames } from "react-day-picker";
import { es } from "react-day-picker/locale";
import { isPast, isSameDay } from "date-fns";


export default function BookingDatePicker({
    displayRange,
    setRange,
    minBookingLength,
    maxBookingLength,
    bookedDates
}) {

    const defaultClassNames = getDefaultClassNames();

    return (
        <div className="flex flex-col justify-between">
            <DayPicker
                locale={es}
                classNames={{
                    months: `${defaultClassNames.months} mx-[6%] my-[8%]`,
                    month: `${defaultClassNames.month} w-full`,
                    month_grid: `${defaultClassNames.month_grid} w-full`,
                }}
                mode="range"
                onSelect={(range) => {
                    setRange(range ?? {});
                }}
                selected={displayRange}
                min={minBookingLength + 1}
                max={maxBookingLength}
                startMonth={new Date()}
                endMonth={new Date(new Date().getFullYear() + 5, 11, 31)}
                captionLayout="dropdown"
                numberOfMonths={2}
                disabled={(curDate) =>
                    isPast(curDate) ||
                    bookedDates.some((date) => isSameDay(date, curDate))
                }
            />
        </div>
    );
}
