// Validation utilities
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  const re = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,16}$)/;
  return re.test(password);
};

export const validateName = (name) => {
  return name.length >= 20 && name.length <= 60;
};

export const validateAddress = (address) => {
  return address.length <= 400;
};