import { Route, Routes } from "react-router-dom"
import FloatingShapes from "./components/FloatingShapes"
import SignupPage from "./pages/SignupPage"
import LoginPage from "./pages/LoginPage"
import HomePage from "./pages/HomePage"
import EmailVerificationPage from "./pages/EmailVerificationPage"


function App() {

  return (
  <>
    <div className="min-h-screen bg-gradient-to-br 
    from-gray-900 via-gray-800 to-gray-700 flex justify-center items-center relative overflow-hidden">
      <FloatingShapes color="bg-purple-900" size="w-64 h-64" top="-5%" left="10%" delay={0} />
      <FloatingShapes color="bg-teal-900" size="w-48 h-48" top="70%" left="80%" delay={5} />
      <FloatingShapes color="bg-amber-900" size="w-32 h-32" top="40%" left="-5%" delay={2} />



      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/verify-email" element={<EmailVerificationPage />} />
      </Routes>


    </div>

   
  </>

  
  )
}

export default App
