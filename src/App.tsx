 
import React, {  useEffect, useState } from 'react'
 
import './App.css'

function App() {

 interface WeatherData {
  location: {
    name: string,
    country: string,
    region: string,
  };
  error:{
    message:string
  }

  current: {
    temp_c: number
    condition: {
      text: string
      icon: string
    };
  };
}



  const [formData,setformData]= useState("")
  const [data,setData]=useState<WeatherData | null>( null)
  const [error,setError]=useState("")
  const [show,setShow] = useState(false)
  

  const API_KEY = import.meta.env.VITE_API_KEY
  const API_URL = import.meta.env.VITE_API_URL
  const URL = `${API_URL}key=${API_KEY}&q=${formData}`
  
  console.log( show)
  console.log(error)
  console.log(data)

 
   
 

const getData= async()=>{

    try{

      if(!formData)return;
      const response =await fetch(URL)
      if(!response.ok){
        throw new Error ("etnter the correct city")
      }
      const data = await response.json()
      console.log(data)
      setData({...data});
      
      console.log("--->>",response)
    setShow(true)
    setError("")
    }
    catch (err:any){
      console.log("error:",err.message)
      setError(err.message)
        setShow(true)

    }

 
   
  }
    
 
  useEffect( ()=> {  navigator.geolocation.getCurrentPosition(
  (position) => {
    setformData(`${position.coords.latitude},${position.coords.longitude}` );
  },
  (error) => {
    console.log("User blocked location:", error.message)
    setError(error.message);
      setShow(true)
  }
 
); 
 
},[]);

useEffect(()=>{
  getData()

},[ formData])

  
  const  handleSubmit =(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()

   getData()


  }
  

  return (
    <>
    <h1 className='text-[30px] sm:text-[50px] font-bold font-capitalize'>check your current wether here</h1>
    <div>
      <form action="" onSubmit={handleSubmit} className='flex gap-2 justify-center'>
        <input type="text"
        autoFocus
        className='border p-2 rounded'
        value={formData}
        onChange={e=>setformData(e.target.value)}
        placeholder='enter the city name' />

        <button className='bg-[#3F384C] text-[#ffff] px-4 p-2 rounded'>submit</button>
      </form>
      

    </div>
    {show ?    (!error? 
    <div>
      <div
    className='flex flex-col item-center justify-center text-[20px] font-bold pt-8 container mx-sm '>
      <h1 className='underline pb-4'>Weather Details:</h1>
      <div className='flex  items-center justify-center'>
        <img   src={`https:${data?.current.condition.icon}`} alt="" />
        <h1>{data?.current.condition.text}</h1>
        </div>
      <h1 className='mb-4'> Temparature:{data?.current.temp_c}°  </h1>
 
       
        <h1 className='underline pb-4'>Location Details:</h1>
      <h1> Location:{data?.location.name}  </h1>
 
      <h1> Region:{data?.location.region}  </h1>
      </div> 

      <div>

      </div>
      </div>
      
    :error) :""}
      
   </>
  )
}

export default App
