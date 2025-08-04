import Image from "next/image";
import SikLogo from "../../public/sik.png";
import MLZSLogo from "../../public/mlzs.png";
import SXHSLogo from "../../public/sxhs.png";

export default function Education() {
  return (
    <div
      id="education"
      className="p-4 flex flex-col justify-center items-center bg-gray-300 gap-y-8 pt-16"
    >
      <div className="text-xl sm:text-2xl text-black font-semibold border-4 border-black p-2">
        Education
      </div>

      <div className="sm:w-[70%] w-[90%]">
        <ol className="relative border-s border-gray-400 ml-4 sm:ml-6">
          {/* College */}
          <li className="mb-10 ms-10">
            <span className="absolute flex items-center justify-center w-10 h-10 bg-white rounded-full -start-5 ring-8 ring-white">
              <Image src={SikLogo} alt="sik-logo" width={40} height={40} />
            </span>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-y-1 sm:gap-y-0">
              <h3 className="text-lg font-semibold text-black">
                Siksha &apos;O&apos; Anusandhan University
              </h3>
              <h3 className="text-lg font-semibold text-black sm:text-right">
                Bhubaneswar
              </h3>
            </div>
            <span className="block mb-2 text-black">
              November 2021 - June 2025
            </span>
            <p className="mb-4 text-lg text-black font-light text-justify">
              BTech <span className="font-semibold">Computer Science and Engineering</span>
            </p>
          </li>

          {/* 12th */}
          <li className="mb-10 ms-10">
            <span className="absolute flex items-center justify-center w-10 h-10 bg-white rounded-full -start-5 ring-8 ring-white">
              <Image src={MLZSLogo} alt="mlzs-logo" width={40} height={40} />
            </span>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-y-1 sm:gap-y-0">
              <h3 className="text-lg font-semibold text-black">
                Mount Litera Zee School
              </h3>
              <h3 className="text-lg font-semibold text-black sm:text-right">
                Jajpur
              </h3>
            </div>
            <span className="block mb-2 text-black">
              April 2018 – May 2020
            </span>
            <p className="mb-4 text-lg text-black font-light text-justify">
              CBSE Board <span className="font-semibold">Science (PCMB)</span>
            </p>
          </li>

          {/* 10th */}
          <li className="mb-10 ms-10">
            <span className="absolute flex items-center justify-center w-10 h-10 bg-white rounded-full -start-5 ring-8 ring-white">
              <Image src={SXHSLogo} alt="sxhs-logo" width={40} height={40} />
            </span>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-y-1 sm:gap-y-0">
              <h3 className="text-lg font-semibold text-black">
                St. Xavier&apos;s High School
              </h3>
              <h3 className="text-lg font-semibold text-black sm:text-right">
                Jajpur
              </h3>
            </div>
            <span className="block mb-2 text-black">
              April 2017 – March 2018
            </span>
            <p className="mb-4 text-lg text-black font-light text-justify">
              CBSE Board <span className="font-semibold">Science</span>
            </p>
          </li>
        </ol>
      </div>
    </div>
  );
}
