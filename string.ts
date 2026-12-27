export { }

function countVowels(s: string): number {
    let vowelCount = 0;

    for (const ch of s) {
        if ("aeiou".includes(ch.toLowerCase())) {
            vowelCount++;
        }
    }
    return vowelCount;
}

function reverse(s: string): string {
    let reversed = "";
    for (const ch of s) {
        reversed = ch + reversed;
    }
    return reversed;
}

const word = "Osijek";
console.log(`Samoglasnika: ${countVowels(word)}`);
console.log(`Obrnuto: ${reverse(word)}`);