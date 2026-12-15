import { cn } from "@/lib/utils";
import Intro from '@/components/home/Intro'
import Technologies from '@/components/home/Technologies'
import EducationExperience from '@/components/home/EducationExperience'
import Projects from '@/components/home/Projects'

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-black text-white">
      <div
        className={cn(
          "absolute inset-0",
          "bg-size-[40px_40px]",
          "bg-[linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black mask-[radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>

      <div className="relative z-20 flex flex-col items-center min-h-screen px-8 py-12">
        <div className="w-full max-w-4xl">
          <pre className="text-white text-[10px] font-bold select-none mb-8 leading-none ">
            {`                                                                                      
                         ,,                                                 
\`7MMM.     ,MMF'       \`7MM                                                 
  MMMb    dPMM           MM                                                 
  M YM   ,M MM  .gP"Ya   MM \`7M'   \`MF'\`7M'   \`MF'\`7MMpMMMb.                
  M  Mb  M' MM ,M'   Yb  MM   VA   ,V    VA   ,V    MM    MM                
  M  YM.P'  MM 8M""""""  MM    VA ,V      VA ,V     MM    MM                   
  M  \`YM'   MM YM.    ,  MM     VVV        VVV      MM    MM                     
.JML. \`'  .JMML.\`Mbmmd'.JMML.    W         ,V     .JMML  JMML.                  
                                          ,V                                      
                                       OOb"                                       
                                            ,,                          ,,        
  .g8"""bgd                               \`7MM                        \`7MM      
.dP'     \`M                                 MM                          MM       
dM'       \`   ,pW"Wq.\`7MM  \`7MM   ,6"Yb.    MM   ,6"Yb.  \`7Mb,od8  ,M""bMM    
MM           6W'   \`Wb MM    MM  8)   MM    MM  8)   MM    MM' "',AP    MM       
MM.    \`7MMF'8M     M8 MM    MM   ,pm9MM    MM   ,pm9MM    MM    8MI    MM       
\`Mb.     MM  YA.   ,A9 MM    MM  8M   MM    MM  8M   MM    MM    \`Mb    MM      
  \`"bmmmdPY   \`Ybmd9'  \`Mbod"YML.\`Moo9^Yo..JMML.\`Moo9^Yo..JMML.   \`Wbmd"MML.
        `}
          </pre>
        </div>
        <div className="w-full max-w-4xl mt-4 space-y-10">
          <Intro />
          <Technologies />
          <EducationExperience />
          <Projects />
        </div>
        <footer className="mt-16 text-sm text-center text-neutral-500"></footer>
      </div>
    </div>
  );
}
