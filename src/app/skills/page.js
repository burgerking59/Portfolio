"use client"

import Image from "next/image"
import Link from 'next/link';
import { Navbar } from '../nav'
import { useEffect, useRef, useState } from "react";
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  useHover,
  useFocus,
  useDismiss,
  useRole,
  useInteractions,
  FloatingPortal
} from "@floating-ui/react";


export default function Projects() {
  return (
    <div className="overflow-y-scroll h-screen">
    <Navbar name={"process"} />
    <main className="bg-white text-text px-8 gap-1 sm:gap-5 items-center justify-center flex min-h-screen w-full md:w-[70vw] md:absolute md:top-0 md:right-0  flex-col items-center">
      
      <div className="flex h-full max-w-[90vw]">
        <div className="flex flex-col mt-4 gap-4 sm:gap-4 h-full justify-between">
          <div className=" rounded-xl myShadow h-full align-middle items-center flex  w-full bg-black p-2 md:p-8">
          <p className="text-white opacity-70 text-base">
            These are some of the technologies I have used to develop different projects. 
          </p>
          </div>
          <div className="flex items-center gap-8 max-sm:flex-wrap">
            <div className="w-full">
            <div className=" rounded-xl h-full align-middle items-center flex  w-fit bg-black p-2 md:p-4">
                <p className="text-white opacity-70 text-base">Design</p>
                
            </div>
            </div>
            <Skill 
            id="figma"
            image="/figmaLogo.png" 
            text="I use Figma to design all of my projects. I use it to create wireframes and test colours, fonts and layouts." 
            />
            <div className="w-full hidden sm:block"></div>
            <div className="w-full hidden sm:block"></div>
          </div>

          <div className="flex items-center gap-8 max-sm:flex-wrap">
            <div className="w-full">
              <div className=" rounded-xl h-full align-middle items-center flex  w-fit bg-black p-2 md:p-4">
                  <p className="text-white opacity-70 text-base">Frontend</p>
                  
              </div>
            </div>
            <Skill 
            id="react"
            image="/reactLogo.png" 
            text="I have used react for a few websites including this one. It is useful for creating components to reuse and quickly make changes." 
            />
            <Skill 
            id="tailwind"
            image="/tailwindLogo.png" 
            text="I use Tailwind in most of my projects. I typically use a css file to some general styles that are applied to many elements, then I use Tailwind to adjust specific elements." 
            />
            <Skill 
            id="wordpress"
            image="/wordpressLogo.png" 
            text="I have used Wordpress for the Broadland Cycle Hire website. I experimented with a variety of themes and plugins to fit the needs of the project." 
            />
          </div>

          <div className="flex items-center gap-8 max-sm:flex-wrap">
            <div className="w-full">
            <div className=" rounded-xl h-full align-middle items-center flex  w-fit bg-black p-2 md:p-4">
                <p className="text-white opacity-70 text-base">Backend</p>
                
            </div>
            </div>
            <Skill
            id="laravel" 
            image="/laravelLogo.png" 
            text="I learnt Laravel during university and used it for a couple of projects including a team project. I found it very easy to connect to the database and extract the required data." 
            />
            <Skill 
            id="nextjs"
            image="/nextjsLogo.png" 
            text="I learnt NextJs as an alternative to Laravel as it is more lightweight and easier to host." 
            />
            <Skill 
            id="supabase"
            image="/supabaseLogo.png" 
            text="I have used Supabase for one project as I needed a database to work with NextJs." 
            />
          </div>

          <div className="flex items-center gap-8 max-sm:flex-wrap">
            <div className="w-full">
            <div className=" rounded-xl h-full align-middle items-center flex  w-fit bg-black p-2 md:p-4">
                <p className="text-white opacity-70 text-base">Languages</p>
                
            </div>
            </div>
            <Skill 
            id="js"
            image="/jsLogo.png" 
            text="For most websites I primarily use JavaScript but I have started to use TypeScript." 
            />
            <Skill 
            id="python"
            image="/pythonLogo.png" 
            text="Python was the first language I learnt and I have used it throughout school and university on a variety of projects. I have also used GDscript to make games, which is a very similar language." 
            />
            <Skill 
            id="csharp"
            image="/csharpLogo.png" 
            text="For a game development module in university I used Unity which uses C#." 
            />
          </div>

        </div>
      </div>
    </main>
    </div>
  )
}

const Skill = (props) => {
 const [isOpen, setIsOpen] = useState(false);

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    placement: "bottom",
    // Make sure the tooltip stays on the screen
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(5),
      flip({
        fallbackAxisSideDirection: "start"
      }),
      shift()
    ]
  });

  // Event listeners to change the open state
  const hover = useHover(context, { move: false });
  const focus = useFocus(context);
  const dismiss = useDismiss(context);
  // Role props for screen readers
  const role = useRole(context, { role: "tooltip" });

  // Merge all the interactions into prop getters
  const { getReferenceProps, getFloatingProps } = useInteractions([
    hover,
    focus,
    dismiss,
    role
  ]);

  return (
    <>
      <div className="sm:w-full">
        <button ref={refs.setReference} {...getReferenceProps()} className="max-w-[20vw] max-h-[20vw] sm:max-w-[5rem] sm:max-h-[5rem] border border-black rounded-3xl p-3 hover:bg-[#e2e2e2]">
          <Image alt="Technology Icon" className="" src={props.image} width={500} height={500}/>
        </button>
      </div>
      <FloatingPortal>
        {isOpen && (
          <div
            className="Tooltip myShadow max-w-[40vw] sm:max-w-[20vw] bg-black text-white p-2 rounded-xl"
            ref={refs.setFloating}
            style={floatingStyles}
            {...getFloatingProps()}
          >
            {props.text}
          </div>
        )}
      </FloatingPortal>
    </>
  );
}