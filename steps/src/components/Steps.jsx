import Message from './Message'
import Numbers from './Numbers'
import { useState } from 'react'

export default function Steps() {

  const [step, setStep] = useState(1)
  
  const messages = [
    'Learn React ⚛️',
    'Apply for jobs 💼',
    'Invest your new income 🤑',
  ]

  return (
    <div className='step-container'>
        <div className="steps">
          <Numbers step={step} />
          <Message step={step} message={messages[step - 1]} />
          <div className="buttons">
            <button
              className={step === 1 ? 'disabled' : ''}
              disabled={step === 1}
              onClick={() => setStep((c) => c - 1)}
            >
              Previous
            </button>
            <button
              className={step === 3 ? 'disabled' : ''}
              disabled={step === 3}
              onClick={() => setStep((c) => c + 1)}
            >
              Next
            </button>
          </div>
        </div>
    </div>
  )
}
