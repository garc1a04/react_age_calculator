interface TextProps {
    days: string;
    months: string;
    years: string;
    className?: string;
}

function Text({ days, months, years, className }: TextProps) {

    const isValid = (days: string, months: string, years: string) => {
        if(days === "" && months === "" && years === "") {
            return false;
        }

        return true;
    }


    return (
        <>
            <p className={`text-[100px] font-poppins font-bold m-0 p-0 ${className}`}>
                {isValid(days, months, years) ? years : "--"} years 
            </p>

            <p className={`text-[100px] font-poppins font-bold m-0 p-0 ${className}`}>
                {isValid(days, months, years) ? months : "--"} months
            </p>

            <p className={`text-[100px] font-poppins font-bold m-0 p-0${className}`}>
                {isValid(days, months, years) ? days : "--"} days
            </p>
        </>
    )
}

export default Text