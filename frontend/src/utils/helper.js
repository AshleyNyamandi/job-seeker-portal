  // Validate functions
export  const validateEmail = (email) => {
    if (!email.trim()) return "Email is required"
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) return "Please enter a valid email address"
    return "";
  }

