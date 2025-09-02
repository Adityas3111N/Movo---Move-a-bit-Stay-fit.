export const calcBMI = (weightKg: number, heightCm: number) => {
  const h = heightCm / 100;
  if (!h || !weightKg) return { bmi: 0, category: 'unknown' };
  const bmi = +(weightKg / (h * h)).toFixed(1);
  const category =
    bmi < 18.5 ? 'underweight' :
    bmi < 25   ? 'healthy'     :
    bmi < 30   ? 'overweight'  : 'obese';
  return { bmi, category };
};
