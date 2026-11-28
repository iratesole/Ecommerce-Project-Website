import { it, expect, describe } from 'vitest';
//Lets us careat the test 

import { formatMoney } from './money';

//the functions and other methods are written give us the feel of what we are doing in the like written in enlgish. 

describe('FormatMoneyFunction', () => {
    it('formats 1999 cents as 19.99', () => {
        expect(formatMoney(1999)).toBe('19.99');
    });

    it('displays 2 decimals', () => {
        expect(formatMoney(1090)).toBe('10.90');
        expect(formatMoney(100)).toBe('1.00');
    });
});




