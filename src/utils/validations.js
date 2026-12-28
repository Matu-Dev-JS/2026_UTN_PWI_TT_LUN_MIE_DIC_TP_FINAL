export function validateEmail (email){
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
}

export function validateStringMinLength (value, min_lenght){
    return value.length >= min_lenght
}

export function validatePassword (password){
    if (typeof password !== 'string') return false
    return password.length > 8 && /[A-Z]/.test(password) && /\d/.test(password)
}