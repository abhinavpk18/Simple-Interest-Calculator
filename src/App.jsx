import { TextField } from '@mui/material'
import './App.css'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useState } from 'react';



function App() {

  const [interest, setIntereset] = useState(0)
  const [principle, setPrinciple] = useState(0)
  const [rate, setRate] = useState(0)
  const [year, setYear] = useState(0)

  const [invalidPrinciple, setInvalidPrinciple] = useState(false)
  const [invalidRate, setInvalidRate] = useState(false)
  const [invalidYear, setInvalidYear] = useState(false)

  const validateInput = (inputTag) => {
    const { name, value } = inputTag;
    console.log(name, value);
    // console.log(!!value.match(/^[0-9]*.?[0-9]+$/));
    // console.log(!!value.match(/^\d*.?\d+$/));

    if (name == "principle") {
      setPrinciple(value)
      if (!!value.match(/^\d+\.?\d+$/)) {
        setInvalidPrinciple(false)
      } else {
        setInvalidPrinciple(true)
      }
    }




    if (name == "rate") {
      setRate(value)
      if (!!value.match(/^\d+\.?\d+$/)) {
        setInvalidRate(false)
      } else {
        setInvalidRate(true)
      }
    }



    if (name == "year") {
      setYear(value)
      if (!!value.match(/^\d+\.?\d+$/)) {
        setInvalidYear(false)
      } else {
        setInvalidYear(true)
      }
    }

  };

  const handleCalculate = (e) => {
    e.preventDefault()
    if (principle && rate && year) {
      setIntereset(principle * rate * year / 100)
    } else {
      alert("Please fill the form!!!")

    }
  }

  const handleReset = () => {
    setIntereset(0)
    setPrinciple(0)
    setRate(0)
    setYear(0)
    setInvalidPrinciple(false)
    setInvalidRate(false)
    setInvalidYear(false)
  }


  return (
    <>
      <div style={{ width: "100%", minHeight: "100vh" }} className='d-flex justify-content-center align-items-center bg-dark'>

        <div style={{ width: "600px" }} className='bg-light rounded p-5'>

          <h3>Simple Interest Calculator</h3>
          <p>Calculate your simple interest Easily!</p>

          <div className='bg-warning p-3 text-light text-center rounded'>

            <h1>{interest}</h1>
            <p className='fw-bolder'>Total Simple Interest</p>

          </div>

          <form action="" className='mt-5'>

            {/*Principle*/}
            <div className='mb-3'>
              <TextField className='w-100' id="outlined-basic" label="₹ Principle Amount" variant="outlined" onChange={(e => validateInput(e.target))} name="principle" value={principle || ""} />
            </div>

            {/* invalidprinciple */}
            {
              invalidPrinciple && <div className='mb-3 text-danger fw-bolder'>Invalid Principle Amount!!</div>
            }

            {/* rate */}
            <div className='mb-3'>
              <TextField className='w-100' id="outlined-basic" label="₹ Rate of Interest" variant="outlined" onChange={(e => validateInput(e.target))} name="rate" value={rate || ""} />
            </div>

            {/* invalidrate */}
            {
              invalidRate && <div className='mb-3 text-danger fw-bolder'>Invalid Rate !! </div>
            }


            {/* year */}
            <div className='mb-3'>
              <TextField className='w-100' id="outlined-basic" label="₹ Year (yr)" variant="outlined" onChange={(e => validateInput(e.target))} name="year" value={year || ""} />
            </div>

            {/* invalidyear */}
            {
              invalidYear && <div className='mb-3 text-danger fw-bolder'>Invalid Year!!</div>
            }

            <Stack direction="row" spacing={2}>

              <Button className='bg-dark' style={{ width: "50%", height: "70px" }} variant="contained" disabled={invalidPrinciple || invalidRate || invalidYear} onClick={handleCalculate} type='submit'>CALCULATE</Button>

              <Button className='border border-dark text-dark' style={{ width: "50%", height: "70px" }} variant="outlined" onClick={handleReset}>RESET</Button>

            </Stack>

          </form>
        </div>

      </div>
    </>
  )
}
export default App