import Moodindex from '@/components/ui/Moodindex'
import Moodoutput  from '@/components/ui/Moodoutput'
import { TextEffect } from '@/components/ui/text-effect'
import { useState } from 'react'

const Home = () => {

    const [mood, setMood] = useState("");
    const [subject, setSubject] = useState("");
    const [footer, setFooter] = useState("");
    const [Generator, setGenerator] = useState(false);

    const handleGenerator = () => {
        const lowerMood = mood.toLowerCase();
        if(lowerMood.includes("happy")){
            setSubject("mone Happy aanano!");
            setFooter("சிறப்பு மிக சிறப்பு!"); 
        } else if(lowerMood.includes("sad")){
            setSubject("we fucked up! bro");
            setFooter("Intha maari nerathula veeranga adikadi soldra vaartha yenna theriyuma **tha paathukalam**");
        } else if(lowerMood.includes("angry")){
            setSubject("don't argue");
            setFooter("just say romba sadhathosam and move on");
        }else{
            setSubject("Mood Updatu");
            setFooter("நன்றி வணக்கம்")
        }
        setGenerator(true);
    }

    const handleReset = () => {
            setMood("");
            setSubject("");
            setFooter("");
            setGenerator(false);
        }
        
  return (
    <div className='max-w-xl mx-auto mt-20 p-6 rounded-lg shadow-2xl bg-white space-y-6'>
        <h2 className='text-2xl font-bold text-gray-800 text-center'>
            <TextEffect per='char' preset='fade'>
                Moodmail! generator
            </TextEffect>
        </h2>
        {!Generator ? (
        <Moodindex mood={mood} setMood={setMood}
        onGenerate={handleGenerator}
        disabled={Generator}
        />
        ):(
        <Moodoutput  subject={subject} footer={footer} onReset={handleReset}/>
        )}
    </div>
  )
}

export default Home