// Utility to parse and format error messages
export class ErrorHandler {
  static formatError(error) {
    // Zod validation errors
    if (error.response?.data?.errors && Array.isArray(error.response.data.errors)) {
      return error.response.data.errors
        .map(err => {
          if (err.path && err.message) {
            return `${err.path}: ${err.message}`
          }
          return err.message || 'Validation error occurred'
        })
        .join(' | ')
    }

    // Backend error message
    if (error.response?.data?.message) {
      return error.response.data.message
    }

    // Custom error message
    if (error.message) {
      return error.message
    }

    return 'An unexpected error occurred'
  }

  static getFieldErrors(error) {
    const fieldErrors = {}
    
    if (error.response?.data?.errors && Array.isArray(error.response.data.errors)) {
      error.response.data.errors.forEach(err => {
        if (err.path) {
          fieldErrors[err.path] = err.message
        }
      })
    }
    
    return fieldErrors
  }
}

export default ErrorHandler
