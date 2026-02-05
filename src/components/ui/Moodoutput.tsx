import {Input} from '@/components/ui/input'
import {Button} from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

type Props = {
    subject:string;
    footer:string;
    onReset:() => void
}


const Moodoutput = ({subject, footer, onReset}:Props) => {
  return (
    <div className='space-y-4'>
        <div>
            <label className='block font-medium'>subject:</label>
            <Input value={subject} readOnly /> 
        </div>
        <div>
            <label className='block font-medium'>footer signature:</label>
            <Textarea value={footer} readOnly/>
        </div>
        <Button variant='destructive' className='w-full' onClick={onReset}>
            Reset
        </Button>
    </div>
  )
}

export default Moodoutput
