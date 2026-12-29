// Each supported decimal alphabet is a contiguous run of ten code points.
// Keep the mask's output in ASCII, as it is for the existing keypad.
const zeros = [0x0660, 0x06f0, 0x0966, 0x09e6, 0x0e50, 0x1040, 0xff10];

export default function normalizeNumber(text) {
    if (!/[^\x00-\x7f]/.test(text)) return text;
    return text.replace(/[^\x00-\x7f]/g, char => {
        if (char === '\u2212' || char === '\uff0d') return '-';
        const code = char.charCodeAt(0);
        for (let i = 0; i < zeros.length; i++) {
            const digit = code - zeros[i];
            if (digit >= 0 && digit <= 9) return String(digit);
        }
        return char;
    });
}
