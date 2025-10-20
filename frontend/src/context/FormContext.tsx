
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type PersonalInfo = {
  name: string;
  nationalId: string;
  dob: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  country: string;
  phone: string;
  email: string;
};

export type FamilyFinancial = {
  maritalStatus: string;
  dependents: number | null;
  employmentStatus: string;
  monthlyIncome: number | null;
  housingStatus: string;
};

export type Situation = {
  currentFinancialSituation: string;
  employmentCircumstances: string;
  reasonForApplying: string;
};

export type FormData = {
  personal: PersonalInfo;
  family: FamilyFinancial;
  situation: Situation;
};

type FormContextT = {
  data: FormData;
  update: (section: keyof FormData, value: Partial<FormData[keyof FormData]>) => void;
  reset: () => void;
};

const defaultData: FormData = {
  personal: {
    name: '',
    nationalId: '',
    dob: '',
    gender: '',
    address: '',
    city: '',
    state: '',
    country: '',
    phone: '',
    email: ''
  },
  family: {
    maritalStatus: '',
    dependents: null,
    employmentStatus: '',
    monthlyIncome: null,
    housingStatus: ''
  },
  situation: {
    currentFinancialSituation: '',
    employmentCircumstances: '',
    reasonForApplying: ''
  }
};

const FormContext = createContext<FormContextT | null>(null);

export const FormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<FormData>(() => {
    // Load saved form data from localStorage or use default data
    const saved = localStorage.getItem('application_form');
    return saved ? JSON.parse(saved) : defaultData;
  });

  // Persist form data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('application_form', JSON.stringify(data));
  }, [data]);

  // Function to update a specific section of the form data
  const update: FormContextT['update'] = (section, value) => {
    setData(prev => ({ ...prev, [section]: { ...prev[section], ...value } }));
  };

 // Function to reset the form data to its default state
  const reset = () => setData(defaultData);

  // Memoize the context value to avoid unnecessary re-renders
  const value = useMemo(() => ({ data, update, reset }), [data]);

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
};

// Hook to access form data and actions
export const useFormData = () => {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useFormData must be used within FormProvider');
  return ctx;
};
