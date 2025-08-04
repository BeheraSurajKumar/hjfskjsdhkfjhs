import Image, { StaticImageData } from "next/image";
import MuLogo from "../../public/mu.png";
import ComLogo from "../../public/com.png";
import SnLogo from "../../public/snn.png";
import MmLogo from "../../public/mmm.png";
import DevLogo from "../../public/dev.png";

interface ExperienceDataType {
  company: string;
  logo: StaticImageData;
  role: string;
  location: string;
  duration: string;
  description: string;
}

export default function Experience() {
  const experienceData: ExperienceDataType[] = [
    {
      company: "Mu Sigma Inc.",
      logo: MuLogo,
      role: "Decision Scientist",
      location: "Bengaluru",
      duration: "August 2025 - Current",
      description: "",
    },
    {
      company: "Mahindra Comviva",
      logo: ComLogo,
      role: "AIML Trainee",
      location: "Hybrid",
      duration: "July 2024 - September 2024",
      description: "",
    },
    {
      company: "ServiceNow",
      logo: SnLogo,
      role: "ServiceNow Developer",
      location: "Remote",
      duration: "May 2024 - July 2024",
      description: "",
    },
    {
      company: "Mercer | mettl",
      logo: MmLogo,
      role: "Campus Ambassador",
      location: "Bhubaneswar",
      duration: "January 2022 - April 2024",
      description: "",
    },
    {
      company: "devtown",
      logo: DevLogo,
      role: "Student Coordinator",
      location: "Bhubaneswar",
      duration: "December 2021 - January 2022",
      description: "",
    },
  ];

  return (
    <div
      id="experience"
      className="p-4 flex flex-col justify-center items-center bg-gray-300 gap-y-8 pt-16"
    >
      <div className="text-xl sm:text-2xl text-black font-semibold border-4 border-black p-2">
        Experience
      </div>

      <div className="sm:w-[70%] w-[90%]">
        <ol className="relative border-s border-gray-400 ml-4 sm:ml-6">
          {experienceData.map((item, idx) => (
            <li key={idx} className="mb-10 ms-10">
              <span className="absolute flex items-center justify-center w-10 h-10 bg-white rounded-full -start-5 ring-8 ring-white">
                <Image
                  src={item.logo}
                  alt={`${item.company.toLowerCase().replace(/\s/g, "-")}-logo`}
                  width={40}
                  height={40}
                />
              </span>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-y-1 sm:gap-y-0">
                <h3 className="text-lg font-semibold text-black">
                  {item.company} - {item.role}
                </h3>
                <h3 className="text-lg font-semibold text-black sm:text-right">
                  {item.location}
                </h3>
              </div>
              <span className="block mb-2 text-black">{item.duration}</span>
              {item.description && (
                <p className="mb-4 text-lg text-black font-light text-justify">
                  {item.description}
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
