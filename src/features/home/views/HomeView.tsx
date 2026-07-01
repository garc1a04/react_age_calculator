import { useState } from "react"
import Input from "../components/Input"

function HomeView() {
  const [day, setDay] = useState("")
  const [month, setMonth] = useState("")
  const [year, setYear] = useState("")

   const isValid = (days: string, months: string, years: string) => {
        if(days === "" || months === "" || years === "") {
            return false;
        }

        if(days.length > 2 || months.length > 2 || years.length > 4) {
            return false;
        }

        if(parseInt(days) < 1 || parseInt(days) > 31) {
            return false;
        }

        if(parseInt(months) < 1 || parseInt(months) > 12) {
            return false;
        }

        if(parseInt(years) < 1900 || parseInt(years) > new Date().getFullYear()) {
            return false;
        }

        return true;
      }

    const yearLogic = (days: string, months: string, years: string) => {
      const now = new Date();
      const birthDate = new Date(parseInt(years), parseInt(months) - 1, parseInt(days));

      let age = now.getFullYear() - birthDate.getFullYear();
      let monthDiff = now.getMonth() - birthDate.getMonth();
      let dayDiff = now.getDate() - birthDate.getDate();

      if (dayDiff < 0) {
          const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0);
          dayDiff += previousMonth.getDate();
          monthDiff--; 
      }

      if (monthDiff < 0) {
          monthDiff += 12;
          age--;
      }

      return [age, monthDiff, dayDiff];
    }

  return (
    <>
      <section className="main bg-[#f0f0f0] width-full h-screen flex flex-col items-center justify-center">
        <section className="main__container bg-white w-[100%] max-w-[900px] h-[650px] py-12 px-16 rounded-2xl flex flex-col">
            <div className="main__inputs flex item-center w-[100%] gap-8 mb-2">
              <Input
                label="DAY"
                placeholder="DD"
                type="text"
                name="day"
                value={day}
                onChange={(e) => setDay(e.target.value)}
              />

              <Input
                label="MONTH"
                placeholder="MM"
                type="text"
                name="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
              />

              <Input
                label="YEAR"
                placeholder="YYYY"
                type="text"
                name="year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              />
            </div>
            
            <div className="main__divider flex items-center justify-center w-[100%]">
                <hr className="border w-full border-t-2 border-[#f0f0f0] rounded-full" />

                <div className="main__divider-icon bg-[#854dff] p-7 rounded-full flex items-center justify-center">
                    <img className="w-14" src="src/assets/images/icon-arrow.svg" alt="Description" />
                </div>
            </div>

            <div className="main__result">
              <p className="text-[100px] font-poppins font-bold m-0 p-0 leading-[6rem]">
                 <span className="text-purple-600"> {isValid(day, month, year) ? yearLogic(day, month, year)[0] : "--"} </span> years 
              </p>

              <p className="text-[100px] font-poppins font-bold m-0 p-0 leading-[6rem]">
                  <span className="text-purple-600"> {isValid(day, month, year) ? yearLogic(day, month, year)[1] : "--"} </span> months
              </p>

              <p className="text-[100px] font-poppins font-bold m-0 p-0 leading-[6rem]">
                  <span className="text-purple-600"> {isValid(day, month, year) ? yearLogic(day, month, year)[2] : "--"} </span> days
              </p>
            </div>
        </section>
      </section>    
    </>
  )
}

export default HomeView