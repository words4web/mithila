import type { ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  align?: 'left' | 'center';
  className?: string;
}

export interface FormAlertProps {
  type: 'success' | 'error';
  message: string;
}

export interface CounterStatProps {
  target: number;
  eyebrow: string;
  label: string;
}

export interface PageHeroProps {
  page: 'about' | 'menu' | 'contact' | 'booking' | 'takeaway';
}

export interface NavLinkItem {
  href: string;
  label: string;
}

export interface BottomTabItem {
  href: string;
  label: string;
  icon: 'home' | 'menu' | 'order' | 'book';
  isCart?: boolean;
}
