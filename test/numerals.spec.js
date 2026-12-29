import React from 'react'
import ReactDOM from 'react-dom'
import { expect } from 'chai'
import TestUtils from 'react-addons-test-utils'
import CurrencyInput from '../src/index'
import setup from './setup'

describe('currency digits', function() {
    let root;
    before(function() { setup(); });
    beforeEach(function() { root = document.createElement('div'); });
    afterEach(function() { ReactDOM.unmountComponentAtNode(root); });

    ['١٢٣٤٥', '۱۲۳۴۵', '१२३४५', '১২৩৪৫', '１２３４５', '๑๒๓๔๕', '၁၂၃၄၅', '1٢3۴5'].forEach(function(text) {
        it('preserves ' + text + ' through onChange and a controlled update', function() {
            let result;
            const onChange = (masked, raw) => { result = [masked, raw]; };
            const render = value => ReactDOM.render(
                <CurrencyInput value={value} onChange={onChange} />, root
            );
            render('0');
            const input = root.querySelector('input');
            input.value = text;
            TestUtils.Simulate.change(input);
            expect(result).to.deep.equal(['123.45', 123.45]);
            render(result[0]);
            expect(input.value).to.equal('123.45');
        });
    });

    it('normalizes digits before parsing configured separators', function() {
        const field = ReactDOM.render(
            <CurrencyInput value="−۱٬۲۳۴٫۵۶" allowNegative decimalSeparator="٫" thousandSeparator="٬" />, root
        );
        expect(field.getMaskedValue()).to.equal('-1٬234٫56');
        expect(field.state.value).to.equal(-1234.56);
    });

    it('keeps decimal rounding independent of the host locale', function() {
        const field = ReactDOM.render(<CurrencyInput value={1.005} />, root);
        expect(field.getMaskedValue()).to.equal('1.01');
    });
});
