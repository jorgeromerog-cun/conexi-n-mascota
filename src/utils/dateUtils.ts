/**
 * Utility functions for Date calculations and validations
 */

/**
 * Returns the minimum and maximum allowed birth dates for a pet.
 * Max: Today (cannot be born in the future)
 * Min: 15 years ago from today
 */
export const getBirthDateLimits = () => {
  const today = new Date();
  const fifteenYearsAgo = new Date();
  fifteenYearsAgo.setFullYear(today.getFullYear() - 15);

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return {
    min: formatDate(fifteenYearsAgo),
    max: formatDate(today)
  };
};

/**
 * Validates that a pet's birth date is not more than 15 years ago and not in the future.
 * @param birthDateStr - Date string in YYYY-MM-DD format
 */
export const validateBirthDate = (birthDateStr: string): { isValid: boolean; error?: string } => {
  if (!birthDateStr) {
    return { isValid: true };
  }

  // Parse YYYY-MM-DD explicitly to avoid timezone shift issues
  const parts = birthDateStr.split('-');
  if (parts.length !== 3) {
    return { isValid: false, error: 'Formato de fecha de nacimiento inválido.' };
  }

  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);

  const birthDate = new Date(year, month, day);
  if (isNaN(birthDate.getTime())) {
    return { isValid: false, error: 'La fecha de nacimiento no es válida.' };
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const fifteenYearsAgo = new Date(now.getFullYear() - 15, now.getMonth(), now.getDate());

  if (birthDate < fifteenYearsAgo) {
    return {
      isValid: false,
      error: 'La fecha de nacimiento no puede ser mayor a 15 años atrás (la mascota no puede tener más de 15 años).'
    };
  }

  if (birthDate > today) {
    return {
      isValid: false,
      error: 'La fecha de nacimiento no puede ser una fecha futura.'
    };
  }

  return { isValid: true };
};
