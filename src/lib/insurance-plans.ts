export type Plan = {
  name: string;
  price: string;
  annualLimit: string;
  reimbursement: string;
  deductible: string;
  coverage: {
    accidents: boolean;
    illnesses: boolean;
    hereditaryConditions: boolean;
    chronicConditions: boolean;
    cancerTreatment: boolean;
    emergencyCare: boolean;
    specialtyCare: boolean;
    alternativeTherapy: boolean;
    behavioralTherapy: boolean;
    dentalIllness: boolean;
  };
};

export const insurancePlans: Plan[] = [
  {
    name: 'Basic',
    price: 'From $25/mo',
    annualLimit: '$5,000',
    reimbursement: '70%',
    deductible: '$500',
    coverage: {
      accidents: true,
      illnesses: true,
      hereditaryConditions: true,
      chronicConditions: true,
      cancerTreatment: true,
      emergencyCare: true,
      specialtyCare: false,
      alternativeTherapy: false,
      behavioralTherapy: false,
      dentalIllness: false,
    },
  },
  {
    name: 'Standard',
    price: 'From $45/mo',
    annualLimit: '$10,000',
    reimbursement: '80%',
    deductible: '$250',
    coverage: {
      accidents: true,
      illnesses: true,
      hereditaryConditions: true,
      chronicConditions: true,
      cancerTreatment: true,
      emergencyCare: true,
      specialtyCare: true,
      alternativeTherapy: false,
      behavioralTherapy: false,
      dentalIllness: true,
    },
  },
  {
    name: 'Premium',
    price: 'From $75/mo',
    annualLimit: '$20,000',
    reimbursement: '90%',
    deductible: '$100',
    coverage: {
      accidents: true,
      illnesses: true,
      hereditaryConditions: true,
      chronicConditions: true,
      cancerTreatment: true,
      emergencyCare: true,
      specialtyCare: true,
      alternativeTherapy: true,
      behavioralTherapy: true,
      dentalIllness: true,
    },
  },
];

export const getPlanById = (name: string) => {
  return insurancePlans.find(plan => plan.name.toLowerCase() === name.toLowerCase());
};
