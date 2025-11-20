// // Skills.jsx
// import React from "react";

// export default function Skills() {
//   const skills = [
//     "HTML5",
//     "CSS3 / Tailwind",
//     "JavaScript (ES6+)",
//     "React.js",
//     "Node.js",
//     "Express.js",
//     "MongoDB",
//     "Git & GitHub",
//     "REST APIs",
//     "Firebase",
//     "SQL"
//   ];

//   return (
//     <section id="skills" className="py-16 px-6 bg-black text-white">
//       <h2 className="text-4xl font-bold text-center mb-10">
//         My <span className="text-blue-500">Skills</span>
//       </h2>

//       <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {skills.map((skill, i) => (
//           <div
//             key={i}
//             className="bg-gray-800 p-5 rounded-xl text-center font-semibold
//                        shadow-md hover:shadow-blue-500/30 hover:scale-105 
//                        transition duration-300"
//           >
//             {skill}
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
// Skills.jsx
import React from "react";
import { 
  SiHtml5, SiCss3, SiTailwindcss, SiJavascript, SiReact, 
  SiNodedotjs, SiExpress, SiMongodb, SiGithub, 
  SiPython, SiMysql 
} from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML5", icon: <SiHtml5 className="text-orange-500 text-4xl" /> },
    { name: "CSS3", icon: <SiCss3 className="text-blue-500 text-4xl" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-400 text-4xl" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-yellow-400 text-4xl" /> },
    { name: "React.js", icon: <SiReact className="text-cyan-300 text-4xl" /> },
    { name: "Node.js", icon: <SiNodedotjs className="text-green-500 text-4xl" /> },
    { name: "Express.js", icon: <SiExpress className="text-gray-300 text-4xl" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-400 text-4xl" /> },
    { name: "Git & GitHub", icon: <SiGithub className="text-white text-4xl" /> },
    { name: "Python", icon: <SiPython className="text-yellow-500 text-4xl" /> },
    { name: "SQL", icon: <SiMysql className="text-blue-300 text-4xl" /> },
  ];

  return (
    <section id="skills" className="py-16 px-6 bg-black text-white">
      <h2 className="text-4xl font-bold text-center mb-12">
        My <span className="text-blue-500">Skills</span>
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="flex flex-col items-center p-6 bg-gray-800 rounded-2xl 
                       shadow-lg hover:shadow-blue-500/40 hover:scale-105
                       transition duration-300"
          >
            {skill.icon}
            <p className="mt-3 text-lg font-semibold">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
