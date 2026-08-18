import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Basic HTML sanitizer to prevent XSS.
 * Removes <script> tags and strips out basic HTML elements.
 */
export function sanitizeInput(input: string): string {
  if (!input) return "";
  
  // Replace < and > to prevent basic HTML injection
  let sanitized = input.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  
  // Remove anything that looks like a script tag explicitly just in case
  sanitized = sanitized.replace(/&lt;script\b[^<]*(?:(?!&lt;\/script&gt;)<[^<]*)*&lt;\/script&gt;/gi, "");
  
  return sanitized;
}

/**
 * Validates email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates phone format (basic international/national)
 */
export function isValidPhone(phone: string): boolean {
  // Allows optional +, digits, spaces, dashes, parentheses
  const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]*$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 7;
}
