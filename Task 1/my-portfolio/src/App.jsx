import React from "react";

export default function App() {
  const name = "Aryan Naithani";
  const bio =
    "Web engineer, bibliophile and problem solver. I build clean interfaces and enjoy learning new technologies.";
  const skills = ["React", "TypeScript", "Node.js", "CSS", "C++", "SQL"];
  const image =
    "https://media.licdn.com/dms/image/v2/D5603AQGLrU-4_B9_kg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1718829555870?e=1763596800&v=beta&t=NNENcLUWCrkehKRCfVQI9RzmIDuItQ7ZcLamDyTZjHw";
  const email = "aryannaithani77@gmail.com";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 sm:p-6 md:p-10">
      <section
        className="w-full max-w-4xl p-6 sm:p-8 bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10"
        aria-labelledby="profile-heading"
      >
        <div className="flex-shrink-0 flex justify-center md:justify-start w-full md:w-auto">
          <img
            src={image}
            alt={`${name} profile`}
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover ring-4 ring-white shadow-md"
          />
        </div>

        <div className="flex-1 w-full text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <h2
                id="profile-heading"
                className="text-2xl sm:text-3xl font-semibold leading-tight bg-gradient-to-r from-red-500 to-purple-600 bg-clip-text text-transparent"
              >
                {name}
              </h2>
              <p className="mt-1 text-sm sm:text-base text-gray-600">{bio}</p>
            </div>

            <div className="flex justify-center md:justify-end mt-3 md:mt-0">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2 bg-gradient-to-r from-red-500 to-purple-600 text-white font-medium shadow-sm hover:scale-[1.05] transform transition"
                aria-label={`Contact ${name}`}
              >
                Contact
              </a>
            </div>
          </div>

          <div className="mt-5">
            <h3 className="text-sm font-medium text-gray-700">Skills</h3>
            <ul className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-2 rounded-lg border border-gray-100 p-2 text-sm font-medium bg-white/70 shadow-sm hover:bg-sky-50 hover:shadow-md transition-all duration-200 cursor-pointer"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-xs font-semibold shadow-inner">
                    {skill[0].toUpperCase()}
                  </span>
                  <span className="truncate">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
