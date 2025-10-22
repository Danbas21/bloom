// ===== src/app/shared/utils/form-validators.ts =====
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class BloomValidators {
  static email(control: AbstractControl): ValidationErrors | null {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!control.value) {
      return null; // Let required validator handle empty values
    }
    
    return emailPattern.test(control.value) ? null : { email: true };
  }

  static phone(control: AbstractControl): ValidationErrors | null {
    const phonePattern = /^[\+]?[1-9][\d]{0,15}$/;
    
    if (!control.value) {
      return null; // Optional field
    }
    
    return phonePattern.test(control.value.replace(/\s/g, '')) ? null : { phone: true };
  }

  static minWords(minWords: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      
      const wordCount = control.value.trim().split(/\s+/).length;
      return wordCount >= minWords ? null : { minWords: { required: minWords, actual: wordCount } };
    };
  }

  static noSpecialChars(control: AbstractControl): ValidationErrors | null {
    const specialCharsPattern = /[<>\"'&]/;
    
    if (!control.value) {
      return null;
    }
    
    return !specialCharsPattern.test(control.value) ? null : { specialChars: true };
  }

  static maxWords(maxWords: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      
      const wordCount = control.value.trim().split(/\s+/).length;
      return wordCount <= maxWords ? null : { maxWords: { max: maxWords, actual: wordCount } };
    };
  }
}
