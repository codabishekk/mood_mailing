import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

type props={
    mood:string,
    setMood:(val:string) => void,
    onGenerate:() => void,
    disabled:boolean
}

const MoodIndex = ({ mood, setMood, onGenerate, disabled }: props) => {
  return (
    <div className='space-y-4'>
      <Input placeholder='Enter your mood...'
      value={mood} 
      onChange={(e) => setMood(e.target.value)}
      disabled={disabled}
      />
      <Button className='w-full text-align:center' onClick={onGenerate} disabled={disabled}>
        Generate MoodMail
      </Button>
    </div>
  )
}

export default MoodIndex