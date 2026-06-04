import React from 'react'
import Sectionheading from '../atoms/Sectionheading';
import Experiencecard from '../molecules/Experiencecard';
import Projectcard from '../molecules/Projectcard';

export default function Rightsection({}) {
    const projects =[
        {title:"Electrochip",
            desc:"Responsive portfolio using HTml and CSS.",
            image:        "/images/electrochip.jpeg",
github:         "https://github.com/soniasabirali-creator/Electrochip-web",
live:        "https://electrochip-web.vercel.app",
  },
        {
            title:"Free Quotes",
            desc:"responsive portfolio using next.js and Tailwind CSS.",
            image:        "/images/sonu.png",
github: "https://github.com/soniasabirali-creator/portfoliov2",
live: "https://portfoliov2-omega-eight.vercel.app/",

        },
    ];
  return (
    <div className='w-[60%] px-20 py-24 space-y-40 '>
      {/* about */}
<section 
id="about"
className='space-y-10'>

    <Sectionheading title="About"/>
    <p className='text-gray-400 text-lg leading-9'>              I’m a frontend engineer with an expertise in building accessible, pixel-perfect user interfaces. I take pride in crafting thoughtful, inclusive products and have a sharp eye for the little details that elevate user experience. I do my best work at the intersection of design and engineering, where great UX meets clean, scalable code.
  Passionate frontend developer creating
          modern and visually clean interfaces.</p>

          <p className='text-gray-400 text-400 leading-9'> Specialized in Next.js, Tailwind CSS
          and responsive web experiences.</p>
    
</section>
{/* experience */}

<section
id="technologies"
className='space-y-12'>

  <Sectionheading title="Technologies"/>

  {/* paragraph */}

  <p className='text-gray-400 text-lg leading-8 max-w-1xl'>
    Modern technologies and tools
    used for building responsive
    and visually clean interfaces.
  </p>

  {/* cards */}

  <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

    <Experiencecard
      image="/images/react.jpeg"
      title="React JS"
      desc="Modern reusable frontend UI development."
    />

    <Experiencecard
      image="/images/next.jpeg"
      title="Next JS"
      desc=" fast scalable React framework websites."
      
    />

    <Experiencecard
      image="/images/image.png"
      title="Tailwind CSS"
      desc="Clean responsive utility-first CSS styling."
      
    />

    <Experiencecard
      image="/images/html.png"
      title="HTML5"
      desc="Semantic accessible structured web layouts."
    />

    <Experiencecard
      image="/images/css.png"
      title="CSS3"
      desc="Attractive animated responsive visual styling."
    />

    <Experiencecard
      image="/images/java.jpeg"
      title="JavaScript"
      desc="Interactive dynamic modern frontend functionality."
    />

  </div>

</section>

{/* projects */}

<section
id="projects"
className='space-y-8'>
            <Sectionheading title="Projects"/>
           {projects.map((item ,index) => (
            <Projectcard
            key={index}
            title={item.title}
            desc={item.desc}
            image={item.image}
            live={item.live}
            github={item.github}/>
           ))}

</section>

<section>
  
    <div className="py-16 flex flex-col items-start">

      <p className="tracking-[4px] uppercase text-[#d4a017] text-sm">
        Let’s Connect
      </p>

      <h2 className="text-3xl md:text-5xl font-bold text-white pt-4 leading-tight">
        Have an Idea, Project <br /> or Creative Work in Mind?
      </h2>

      <p className="text-gray-400 max-w-[600px] pt-5 leading-[32px] text-lg">
        I’m always open to discussing new projects, creative ideas,
        or opportunities to build something meaningful together.
      </p>

      <a
        href="https://wa.me/03079807735"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8"
      >
        <button className="px-6 py-4 rounded-full bg-[#d4a017] text-black font-semibold tracking-[2px] hover:scale-105 duration-300 shadow-[0_0_30px_rgba(212,160,23,0.45)]">
          Reach Me
        </button>
      </a>

    </div>
</section>
    </div>
  )
}
