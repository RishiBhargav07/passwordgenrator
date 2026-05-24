import { useState, useCallback } from "react"

function App() {

  const [length, setLength] = useState(8)
  const [number, setNumber] = useState(false)
  const [character, setCharacter] = useState(false)
  const [password, setPassword] = useState("")

  const passwordGenerator = useCallback(() => {

    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (number) str += "0123456789"
    if (character) str += "!@#$%^&*_{}()+-/*"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)

  }, [length, number, character])

  return (
    <div className="min-h-screen bg-black flex justify-center items-center">

      <div className="w-full max-w-md bg-gray-700 rounded-xl shadow-lg px-6 py-6">

        <h1 className="text-white text-2xl text-center mb-4 font-bold">
          Password Generator
        </h1>

        <input
          type="text"
          value={password}
          readOnly
          placeholder="Password"
          className="w-full px-4 py-2 rounded-lg outline-none bg-white text-black"
        />
        <button>copy</button>

      </div>
      <div>
         <div>
            <input type="range"
            min={8} 
            max={100}
            value={length}
            className="cursor-pointer"
            onChange={(e) => {setLength(e.target.value)}}/>
            <label > Length :{length}</label>
        </div>
        <div>
          <input type="checkbox"
          defaultChecked={number}
          id="numberInput"
          onChange={() => {
            setNumber((prev) => !prev);
          }} />
          <label htmlFor="numberInput">Numbers</label>
        </div><div>
          <input type="checkbox"
          defaultChecked={character}
          id="characterInput"
          onChange={() => {
            setCharacter((prev) => !prev);
          }} />
          <label htmlFor="characterInput">Characters</label>
        </div>
        </div>
    </div>
  )
}

export default App