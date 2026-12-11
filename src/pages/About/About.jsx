import PageTitle from "../../components/PageTitle";
import ProfileImg from "../../images/DCS_PROFILE_LINKED.jpg";


const About = () => {

  const skills = {
    Frontend: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS" , "TypeScript"],
    Backend: ["PHP", "Java", "Node.js", "Express.js", "REST API", "JWT", "MySQL" , "MongoDb", "GraphQL" , "Supabase" ,"PostgreSQL"  ],
    "Developer Tools": [ "Git", "GitHub", "VS Code", "Postman", "XAMPP", "WordPress", "Teams", "Discord", ],
  };


  return (
    <>
      <PageTitle title="About" />


      <main className="
        mx-auto
        w-full
        max-w-[1400px]
        px-5
      ">


        {/* INTRO */}
        <section
          className="
            flex
            flex-col
            gap-10
            py-20

            md:flex-row
            md:gap-12
          "
        >

         <div
          className="
            h-[350px]
            bg-black
            overflow-hidden
          "
        >
          <img
            src={ProfileImg}
            alt="Don Johnson professional profile photo"
            className="
              w-full
              h-full
              object-cover
            "
          />
        </div>



          <div
            className="
              w-full
              md:w-[60%]
              max-w-[600px]
            "
          >

            <h2
              className="
                text-2xl
                font-semibold
                leading-tight

                md:text-3xl
                lg:text-4xl
              "
            >
              I'm Don — a software developer focused on building modern
              web applications and digital experiences.
            </h2>


            <div className="mt-12">


              <h3 className="text-xl font-semibold">
                My approach
              </h3>


              <div
                className="
                  mt-6
                  space-y-6
                  text-lg
                  leading-relaxed
                  text-gray-600
                "
              >

             <p>
            I enjoy turning ideas into functional and reliable digital products.
            I focus on creating clean interfaces, responsive experiences, and
            practical solutions that deliver real value.
          </p>

          <p>
            My approach is driven by curiosity and problem-solving. I enjoy
            understanding how things work, exploring better solutions, and
            continuously improving the way I build websites and applications.
          </p>

          <p>
            I specialize in frontend development while expanding my skills in
            backend technologies and full-stack engineering through hands-on
            projects and real-world experience.
          </p>

          <p>
            I believe good software should be simple to use, thoughtful in its
            details, and reliable behind the scenes.
          </p>

              </div>


            </div>

          </div>

        </section>



        <InfoSection title="Work Experience">

          <Experience
            role="Software Developer Intern"
            date="Jul 2024 – Feb 2025"
            company="MIC Department (Government)"
          />


          <Experience
            role="Frontend Developer"
            date="Apr 2025 – May 2026"
            company="Proweaver"
          />


          <Experience
            role="Junior Full-Stack Developer"
            date="2026 – Present"
            company="Independent Developer"
          />

        </InfoSection>



        <InfoSection title="Education">

          <Experience
            role="Bachelor of Science in Information Technology"
            date="2021 – 2025"
            company="Cebu Eastern College"
            location="Cebu City, Philippines"
          />

        </InfoSection>



        <InfoSection title="Skills & Toolset">

          <div className="space-y-8">

          {
            Object.entries(skills).map(([category, items]) => (

              <div key={category}>

                <h3 className="mb-3 font-semibold">
                  {category}
                </h3>


                <div className="flex flex-wrap gap-3">

                  {
                    items.map(skill => (

                      <span
                        key={skill}
                        className="
                          rounded-lg
                          border
                          border-gray-300
                          px-4
                          py-2
                          text-sm
                        "
                      >
                        {skill}
                      </span>

                    ))
                  }

                </div>

              </div>

            ))
          }

          </div>

        </InfoSection>


      </main>
    </>
  );
};





const InfoSection = ({title, children}) => {

  return (

    <section
      className="
        flex
        flex-col
        gap-6
        border-t
        py-12

        md:flex-row
        md:justify-between
        md:gap-10
      "
    >

      <div
        className="
          w-full
          md:w-[35%]
        "
      >

        <h2 className="
          text-2xl
          font-bold
        ">
          {title}
        </h2>

      </div>



      <div
        className="
          w-full
          md:w-[60%]
        "
      >

        {children}

      </div>


    </section>

  );

};





const Experience = ({
  role,
  date,
  company,
  location
}) => {

return (

<div className="mb-8">

<h3 className="text-lg font-bold">
{role}
</h3>


<p className="text-gray-500">
{date}
</p>


<p className="font-medium">
{company}
</p>


{
location && (
<p className="text-gray-600">
{location}
</p>
)
}


</div>

);

};


export default About;