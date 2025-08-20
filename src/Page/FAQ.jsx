import React from 'react'
import { Globe, HelpCircle, Mail, Mails, PhoneCall } from 'lucide-react';
const questions = [
  {
    question: "What is ProCoin Blockchain?",
    answer: "ProCoin Blockchain is a decentralized platform that enables secure and transparent transactions using blockchain."
  },
  {
    question: "Why ProCoin is better than other?",
    answer: "ProCoin offers faster transaction speeds, lower fees, and enhanced security features compared to other blockchain platforms."
  },
  {
    question:"How scalable is ProCoin?",
    answer: "ProCoin is designed to be highly scalable, capable of handling thousands of transactions per second without compromising performance."
  },
  {
    question: "What ProCoin can be used for?",
    answer: "ProCoin can be used for various applications including smart contracts, decentralized finance (DeFi), and supply chain management."
  },
  {
    question:"When it will be listed on the exchanges?",
    answer: "ProCoin is expected to be listed on major exchanges in the coming months, providing greater accessibility for users."
  },
  {
    question:"What is your current roadmap?",
    answer: "Our roadmap includes expanding our ecosystem, enhancing security features, and launching new partnerships to drive adoption."
    
  },
  {
    question:"When is the new website launching?",
    answer: "The new website is set to launch in the next quarter, featuring a more user-friendly interface and additional resources."
  },
  {
    question:"ProCoin be Lightning Network compatible?",
    answer: "Yes, ProCoin will be compatible with the Lightning Network, enabling faster and cheaper transactions."
  }
]
const AnswerQuestion = ({question,answer})=>(
  <div className='flex '>
    <div>
      <HelpCircle className='w-6 h-6 sm:w-6 sm:h-6 lg:w-7 lg:h-7 xl:w-10 xl:h-10 text-cyan-500 inline bg-[#d4fbcf] p-1 sm:p-1 lg:p-1 xl:p-2 rounded-full' strokeWidth={2}/>
    </div>
    <div className='space-y-1 sm:space-y-1 lg:space-y-2 ml-4'>
      <h2 className='text-base sm:text-lg lg:text-lg xl:text-xl text-[#22477F] font-medium'>{question}</h2>
      <p className='text-[0.85rem] sm:text-[0.9rem] lg:text-[0.9rem] xl:text-base text-gray-400'>{answer}</p>
    </div>
  </div>
)
const FAQ = () => {
  return (
    <>
      <div>
        <div className="FAQ relative w-full h-[3rem] sm:h-[5rem]  xl:h-[6rem]">
          <img src="/Testimonials.jpg" alt="Dental Banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0  ColorOverlay"></div>
          <div className='left-[5%] sm:left-[12%] lg:left-[13%] xl:left-[16%] absolute inset-0 flex items-center justify-start text-white text-xl sm:text-2xl xl:text-3xl '>
            <h1>FAQ</h1>
          </div>
        </div>


        <div className='mb-10 sm:mb-10 lg:mb-15 xl:mb-20'>
          <div className=' my-7 sm:my-8 lg:my-10 xl:my-20 flex flex-col items-center gap-3'>
            <h1 className='text-xl sm:text-2xl lg:text-3xl xl:text-3xl font-light text-[#22477F] text-center p-0.5'>If you can't find the answer for your question, feel free to contact us!</h1>
            <p className='w-[95%] sm:w-[70%] lg:w-[60%] text-center text-gray-400 text-[0.85rem] sm:text-[0.9rem] lg:text-[0.9rem] xl:text-base '>Lorem ipsum dolor sit amet, sed ipsum laoreet, sollicitudin mauris sed mattis enim nullam semper porttitor tortor, tempor maximus felis augue justo, pharetra venenatis.</p>
          </div>
          <div className='grid grid-cols-1 sm:grid-cols-2 w-[90%] sm:w-[98%]  lg:w-[80%] gap-5 sm:gap-10 lg:gap-10 xl:gap-14 px-4 sm:px-8 lg:px-8 xl:px-10 mx-auto items-center'>
            {questions.map((Allquestion, index) => (
              <AnswerQuestion key={index} question={Allquestion.question} answer={Allquestion.answer} />
            ))}
          </div>
        </div>



        <div className='mb-10 sm:mb-10 lg:mb-15 xl:mb-30'>
          <div className=' my-7 sm:my-8 lg:my-10 xl:my-15 flex flex-col items-center gap-4'>
            <h3 className='text-sm sm:text-sm lg:text-base xl:text-lg text-cyan-400 bg-cyan-100 inline p-2 px-5 rounded'>Help</h3>
            <h1 className='text-xl sm:text-2xl lg:text-3xl xl:text-3xl font-light text-[#22477F]'>Additional Questions</h1>
            <p className='w-[90%] sm:w-[60%] lg:w-[50%] text-center text-gray-400 text-[0.85rem] sm:text-[0.9rem] lg:text-[0.9rem] xl:text-base '>Lorem ipsum dolor sit amet consectetur adipiscing elit nulla tempor enim vel erat lacinia quis laoreet urna rutrum eleifend erat non rutrum elementum</p>
          </div>
          <div className='w-[70%] mx-auto grid grid-cols-3 gap-10'>
            <div className='shadow-lg text-center space-y-3 p-10'>
              <PhoneCall className='w-8 h-8 mx-auto'></PhoneCall>
              <h1 className=' text-[#22477F] text-2xl font-medium'>Phone</h1>
              <h4>+885 94 643 342</h4>
            </div>
            <div className='shadow-lg text-center space-y-3 p-10'>
              <Mail className='w-8 h-8 mx-auto'></Mail>
              <h1 className=' text-[#22477F] text-2xl font-medium'>Email</h1>
              <h4>info@compymail.com</h4>
            </div>
            <div className='shadow-lg text-center space-y-4 p-10'>
              <Globe className='w-8 h-8 mx-auto'></Globe>
              <h1 className=' text-[#22477F] text-2xl font-medium'>Fax</h1>
              <h4>+885 84 643 342</h4>
            </div>
          </div>
          
        </div>
      </div>

    


      
    </>
  )
}

export default FAQ
