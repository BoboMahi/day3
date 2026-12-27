export { };
const nums: number[] = [23, 7, 41, 15, 8];

const max: number = Math.max(...nums);
const min: number = Math.min(...nums);
const sum: number = nums.reduce((acc, trenutni) => acc + trenutni, 0);
const prosjek: number = sum / nums.length;

console.log(`Max: ${max}, min: ${min}, zbroj: ${sum}, prosjek: ${prosjek.toFixed(2)}`);
// Max: 41, min: 7, zbroj: 94, prosjek: 18.80