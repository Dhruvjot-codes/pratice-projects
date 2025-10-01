"use client";
import axios from "axios";
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Group, Loader, Send } from 'lucide-react'
import React, { useState } from 'react'
import EmptyBoxState from "./EmptyBoxState";
import GroupSizeUi from "./GroupSizeUi";
import BudgetUi from "./BudgetUi";
import TripDurationUi from "./TripDurationUi"; // import at top

type Message = {
    role: string,
    content: string,
    ui? : string,
}


function ChatBox() {

    const [messages, setMessages] = useState<Message[]>([]);
    const [UserInput, setUserInput] = useState<string>('');
    const [loading, setLoading] = useState(false);
    // const onSend=async () => {
    //   if (!UserInput?.trim())return; 
    //     setUserInput('');
    //     const newMsg:Message={
    //         role: 'user',
    //         content:UserInput
    //     }
    const onSend = async () => {
        if (!UserInput.trim()) return;
        const tempInput = UserInput;
        setLoading(true);
        setUserInput('');
        const newMsg: Message = { role: 'user', content: tempInput };

        setMessages((prev: Message[]) => [...prev, newMsg]);
        // handle send message
        const result = await axios.post('/api/ai-model', {
            messages: [...messages, newMsg]
        })
        setMessages((prev: Message[]) => [...prev, {
            role: 'assistant',
            content: result?.data?.resp,
            ui:result?.data?.ui
        }]);
        console.log(result.data);
        setLoading(false);
    }
// const RenderGenerativeUi=(ui:string|undefined) => {
//     if (ui=='budget')
//     {
//         // buget ui component 
//     }else if(ui=='groupSize')
//     {
//         //  Group Size ui component
//     }return <GroupSizeUi onSelectedOption={(v:string)=>{setUserInput(v); onSend()}}/>
// }

const RenderGenerativeUi = (ui: string | undefined) => {
    if (ui === 'budget') {
        return <BudgetUi onSelectedOption={(v: string) => { setUserInput(v); onSend() }} />;
    } 
    if (ui === 'groupSize') {
        return <GroupSizeUi onSelectedOption={(v: string) => { setUserInput(v); onSend() }} />;
    }
    if (ui === 'tripDuration') {
        return <TripDurationUi onSelectedOption={(v: string) => { setUserInput(v); onSend() }} />;
    }
    return null; // no UI for other messages
};
    return (
        <div className='h-[80vh] flex flex-col'>
            {messages.length === 0 && <EmptyBoxState onselectOption={(v:string)=>{setUserInput(v); onSend()}} />}
            {/* display messages  */}
            <section className='flex-1 overflow-y-auto p-4'>
                {messages.map((msg:Message,index)=>(
                    msg.role == 'user' ?
                        <div className='flex justify-end mt-2' key={index}>
                            <div className='max-w-lg bg-primary text-white px-4 py-2 rounded-lg shadow-md'>
                                {msg.content}
                            </div>
                        </div> :
                        <div className='flex justify-start mt-2' key={index}>
                                <div className='max-w-lg bg-green-500 text-white px-4 py-2 rounded-lg shadow-md'>
                                    {msg.content}
                                    {RenderGenerativeUi(msg.ui??'')}                                
                            </div>
                        </div>
                ))}
                {loading && <div className='flex justify-start mt-2'>
                                <div className='max-w-lg bg-green-500 text-white px-4 py-2 rounded-lg shadow-md'>
                                     <Loader className='h-6 w-6 animate-spin'/>            
                            </div>
                        </div>}
            </section>
            {/* user input  */}

            <section>
                <div className='border rounded-2xl p-4 shadow-md relative'>
                    <Textarea placeholder='Type your message here...' className='w-full h-30 bg-transparent border border-gray-300 focus-visible:ring-0 resize-none rounded-md p-2' onChange={(event) => setUserInput(event.target.value)} value={UserInput} />
                    <Button size={'icon'} className='absolute right-2 bottom-2 bg-blue-500 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full p-2' onClick={() => onSend()}
                    >
                        <Send className='h-6 w-6' />
                    </Button>
                </div>
            </section>
        </div>
    )
}

export default ChatBox