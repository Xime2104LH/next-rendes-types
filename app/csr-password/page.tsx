"use client"
import SliderBar from '@/components/password/SliderBar'
import SwitchInput from '@/components/password/SwitchInput'
import { useState, useEffect } from "react"

const PasswordPage = () => {
    const [password, setPassword] = useState<string>("")
    const [lengthPass, setLengthPass] = useState<number>(8)
    //switches
    const [capitalLetter, setCapitalLetter] = useState<boolean>(true)
    const [lowerCase, setLowerCase] = useState<boolean>(true)
    const [numbers, setNumbers] = useState<boolean>(true)
    const [symbols, setSymbols] = useState<boolean>(true)
    const [showMesagge, setShowMessage] = useState<boolean>(false)

    const generatePassword = () =>{
        let characteres = ""
        let passwordA = ""

        if (capitalLetter) {
            characteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        }

        if (lowerCase) {
            characteres += "abcdefghijklmnopqrstuvxyz"
        }

        if (numbers) {
            characteres += "0123456789"
        }

        if (symbols) {
            characteres += "!@#$%&//()*"
        }

        for (let index = 0; index < lengthPass; index++) {
            passwordA += characteres.charAt(Math.floor(Math.random() * characteres.length) )
            
        }

        setPassword(passwordA)
    }

    const copyPassword = () => {
        navigator.clipboard.writeText(password)
        setShowMessage(true)
    }

    

    useEffect(()=>{
        // eslint-disable-next-line react-hooks/set-state-in-effect
        generatePassword()
    }, [lengthPass, capitalLetter, lowerCase, numbers, symbols])
 

    return (
        <div className="bg-slate-100 w-full h-screen flex justify-center items-center ">
            <div className="bg-gray-200 border border-gray-300 p-5 rounded">
                <h2>Password Generate</h2>
                <hr className="border-gray-300"/>
                <div className='flex'>
                    <input type="text" value={password} onChange={e => setPassword(e.target.value)} placeholder="New Password" className="rounded p-2 my-2 border border-gray-300"  />
                    <button onClick={copyPassword} className="w-20 text-center flex justify-center items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-gray-400 hover:text-gray-800">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
                    </svg>
                    </button>
                    

                </div>
                <SliderBar value={lengthPass} handleValue={setLengthPass}/>
                <div className="flex justify-between pb-3">
                    <SwitchInput title="Mayúsculas" value={capitalLetter} handleValue={setCapitalLetter}/>
                    <SwitchInput title="Minúsculas" value={lowerCase} handleValue={setLowerCase}/>
                </div>
                <div className="flex justify-between pb-3">
                    <SwitchInput title="Números" value={numbers} handleValue={setNumbers}/>
                    <SwitchInput title="Simbolos" value={symbols} handleValue={setSymbols}/>
                </div>
                <button onClick={generatePassword} className="w-full bg-gray-900 text-white p-1 rounded-xs">Generate</button>
               
            </div>
            <div className='absolute bottom-5 right-5'>
                {showMesagge && 
                    (
                        <p className='flex gap-4 justify-between items-center bg-green-500 text-white p-2.5 rounded w-full text-center mt-5 text-sm'>
                            <span>Contraseña Copiada</span> 
                            <svg  onClick={() => setShowMessage(false)} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 hover:cursor-pointer">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                            </svg>

                        </p>
                    )
                }
                
            </div>
        </div>
    )
}

export default PasswordPage