import { useState,useCallback,useEffect} from "react"
function App() {
  const [length,setlength] = useState(6)
  const [numberallowed,setnumber] = useState(true)
  const [charallowed,setchar] = useState(true)
  const [password,createpassword] = useState("")
  const generatepassword = () => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberallowed){
      str+="0123456789"
    }
    if(charallowed){
      str+="!#$%&'()*+,-./:;<=>?@\^_{|}~"
    }
    for(let i = 0;i<length;i++){
      let index = Math.floor(Math.random()*str.length)
      pass+= str[index]
    }
    createpassword(pass)
  }
  const cachedFn = useCallback(generatepassword,[length,numberallowed,charallowed])
  useEffect(() => {
    generatepassword()
  },[length,numberallowed,charallowed])
  return (
    <div className="w-full max-w-md mx-auto p-4 shadow-md text-orange-400 bg-gray-500 rounded-lg">
      <h1 className="text-xl font-bold mb-4 text-center">Password Generator</h1>
      
      <div className="flex items-center shadow-lg rounded-md overflow-hidden mb-4">
        <input
          type="text"
          placeholder="Enter your password"
          className="w-full px-3 py-2 outline-none text-black"
          value = {password}
          readOnly
        />
        <button className="bg-blue-600 px-2 py-2 shadow-md"
         onClick={() => navigator.clipboard.writeText(password).then(() => alert("password copied"))}>
          copy
        </button>
      </div>
      <div className="flex gap-2 text-sm">
        <input type="range" min={6} max={18} value={length} 
        className="cursor-pointer" onChange={(e) => setlength(e.target.valueAsNumber)}/>
        <label> length:{length}</label>
        <input type="checkbox" defaultChecked = {numberallowed} onChange={() => setnumber((prev) => !(prev))}/>
        <label>numbers</label>
        <input type="checkbox" checked = {charallowed} onChange={() => setchar((prev) => !(prev))}/>
        <label>characters</label>
      </div>
    </div>
  )
}

export default App
