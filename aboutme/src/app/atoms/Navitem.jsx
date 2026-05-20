import React from 'react'

export default function Navitem({
  title,
  target,
  active,
  setActive
}) {

  return (

    <button

      onClick={() => {

        setActive(target);

        const section = document.getElementById(target);

        if (section) {

          section.scrollIntoView({
            behavior: "smooth",
          });

        }

      }}

      className={`

      uppercase tracking-[2px] text-lg duration-300

      ${active === target
        ? "text-white hover:text-[#d4a017] "
        : "text-white hover:text-yellow-300"
      }

      `}

    >

      {title}

    </button>

  );
}