const AboutSkills = () => {

  const skills = [
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "PHP",
    "WordPress",
    "Tailwind CSS",
    "Git"
  ];

  return (
    <div className="about_skill">
      <div className="about_list" id="skill">
        <ul className="flex flex-wrap gap-2.5 list-none py-5">

          {skills.map((skill) => (
            <li
              key={skill}
              className="w-full max-w-fit text-center border border-gray-300 px-4 py-1 text-gray-400 transition-colors duration-300 hover:text-black"
            >
              {skill}
            </li>
          ))}

          <li className="w-full max-w-[140px] text-center border border-gray-300 px-4 py-1">
            <a href="/work">
              + More
            </a>
          </li>

        </ul>
      </div>
    </div>
  );
};

export default AboutSkills;