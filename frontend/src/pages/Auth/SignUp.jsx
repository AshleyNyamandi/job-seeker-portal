import React, { useState } from 'react'
import  { motion } from "framer-motion"
import {
  User,
  Mail,
  Lock,
  Upload,
  Eye,
  EyeOff,
  UserCheck,
  Building2,
  CheckCircle,
  AlertCircle,
  Loader,
  DiscAlbum
} from "lucide-react"

import { Link } from 'react-router'

const SignUp = () => {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    role: "",
    avatar: null,
  })

  const [formState, setFormState] = useState({
    loading: false,
    errors: {},
    showPassword: false,
    avatarPreview: null,
    success: false
  })


  // handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev, 
      [name]:  value,
    }))

    // clear errors when user starts typing
    if (formState.errors[name]) {
      setFormState(prev => ({
        ...prev,
        errors: {...prev.errors, [name]: ""}
      }))
    }
  }

  const handleRolesChange = (role) => {

  }

  const handleAvatarChange = (e) => {

  }

  const handleValidateForm = (e) => {

  }

  const handleSubmit = async(e) => {

  }

  if (formState.success) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50 px-4">
        <motion.div
          initial={{opacity: 0, scale: 0.9}}
          animate={{opacity: 1, scale: 1}}
          className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center"
        >
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Account Created!</h2>
          <p className="text-gray-600 mb-4">Welcome to JobPortal</p>
          <div className="flex justify-center">
            <div className="animate-spin w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full" />
          </div>
          <p className="text-sm text-gray-500 mt-2">Redirecting to your dashboard...</p>
        </motion.div>
      </div>
    )
  } 
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 text-sm">
      <motion.div
        initial={{opacity:0, y:20}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.6}}
        className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Create Account</h2>
          <p className="text-gray-600">Join thousands of professionals finding thier dream jobs</p>
        </div>

        <form className="space-y-2">
          {/* name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name*</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                required
                type="text"
                id="name"
                name='fullName'
                placeholder='Ashley Nyamandi'
                value={formData.fullName}
                onChange={handleInputChange}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors
                  ${formState.errors.fullName
                     ? "border-red-500"
                     : "border-gray-300"}`}
              />
            </div>
            {
              formState.errors.fullName && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {formState.errors.fullName}
                </p>                
              )
            }
          </div>

            {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email*</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                required
                type="email"
                id="email"
                name='email'
                placeholder='nyamandiashley@gmail.com'
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors
                  ${formState.errors.email
                     ? "border-red-500"
                     : "border-gray-300"}`}
              />
            </div>
            {
              formState.errors.email && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {formState.errors.email}
                </p>                
              )
            }

          </div>

          {/* Password Field */}
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-2"
              htmlFor="password"
            >
              Password*
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"/>
              <input 
                type={formState.showPassword ? "text" : "password"}
                name="password"
                id="password"
                value={formData.password}
                onChange={handleInputChange}
                className={`
                  w-full pl-10 pr-12 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors
                  ${formState.errors.password ? 'border-red-500' : 'border-gray-300'}
                `}
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setFormState(prev => ({
                  ...prev, 
                  showPassword: !prev.showPassword
                }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {formState.showPassword ? 
                  <EyeOff className="h-5 w-5"/> : 
                  <Eye className="h-5 w-5"/>
                }
              </button>
            </div>
            {
              formState.errors.password && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {formState.errors.password}
                </p>
              )
            }           
          </div>

          {/* Avatar upload */}
          <div>
            <label className='block font-medium text-gray-700 mb-2'>
              Profile Picture (Optional)
            </label>
            <div className='flex items-center space-x-4'>
              <div className='w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden'>
                {
                  formState.avatarPreview ? (
                    <img 
                      src={formState.avatarPreview}
                      alt='avatar preview'
                      className='w-full h-full object-cover'
                    />
                  ) : (
                    <User className='w-8 h-8' />
                  )
                }
              </div>
              <div className='flex-1'>
                <input 
                  type='file'
                  id='avatar'
                  accept='.jpg,.jpeg,.png'
                  onChange={handleAvatarChange}
                  className='hidden'
                />
                <label  
                  htmlFor='avatar'
                  className='cursor-pointer bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 flex items-center space-x-2'
                >
                  <Upload />
                  <span>Upload photo</span>
                </label>
                <p>JPG, PNG up to 5MB</p>
              </div>
            </div>
            {
              formState.errors.avatar && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {formState.errors.avatar}
                </p>
              )
            }             
          </div>

          {/* role selection */}
          <div>
            <label htmlFor="">
              I am a*
            </label>
            <div>
              <button
                type='button'
                onClick={() => handleRolesChange("jobseeker")} 
                className={`p-4 rounded-lg border transition-all 
                  ${formData.role === "jobseeker"
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 hover:border-gray-300"
                  }`}
              >
                <UserCheck className=''/>
                <div>
                  Job Seeker
                </div>
                <div>
                  Looking for opportunities
                </div>
              </button>
              <button
                type='button'
                onClick={() => handleRolesChange("employer")} 
                className={`p-4 rounded-lg border transition-all 
                  ${formData.role === "employer"
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 hover:border-gray-300"
                  }`}
              >
                <Building2 className=''/>
                <div>
                  Employer
                </div>
                <div>
                  Hiring talent
                </div>
              </button>
            </div>
            {
              formState.errors.role && (
                <p className="text-red-500 text-sm mt-1 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {formState.errors.role}
                </p>
              )
            }             
          </div>

          {/* Submit error */}
          {formState.errors.submit && (
            <div>
              <p>
                <AlertCircle />
                {formState.errors.submit}
              </p>
            </div>
          )}

          {/* submit button */}
          <button 
            type="submit"
            disabled={formState.loading}
            className="w-full bg-linear-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {formState.loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin"/>
                <span>Creating Account...</span>
              </>
            ) : (
              <span>Create Account</span>
            )}
          </button> 
          {/* login link */}
          <div className="text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link to="/signin" className="text-blue-600 hover:text-blue-700 font-medium">
                login here
              </Link>
            </p>
          </div>                   
        </form>

      </motion.div>
    </div>
  )
}

export default SignUp