import { TestBed } from '@angular/core/testing';
import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  let calculator: CalculadoraService;

  beforeEach(() => {
    calculator = TestBed.inject(CalculadoraService);
  });

  it('should calculate the four basic operations', () => {
    calculator.inputDigit('8');
    calculator.selectOperator('+');
    calculator.inputDigit('2');
    calculator.calculateResult();
    expect(calculator.display()).toBe('10');

    calculator.clear();
    calculator.inputDigit('8');
    calculator.selectOperator('-');
    calculator.inputDigit('2');
    calculator.calculateResult();
    expect(calculator.display()).toBe('6');

    calculator.clear();
    calculator.inputDigit('8');
    calculator.selectOperator('×');
    calculator.inputDigit('2');
    calculator.calculateResult();
    expect(calculator.display()).toBe('16');

    calculator.clear();
    calculator.inputDigit('8');
    calculator.selectOperator('÷');
    calculator.inputDigit('2');
    calculator.calculateResult();
    expect(calculator.display()).toBe('4');
  });

  it('should show a clear error when dividing by zero and recover after clearing', () => {
    calculator.inputDigit('8');
    calculator.selectOperator('÷');
    calculator.inputDigit('0');
    calculator.calculateResult();

    expect(calculator.display()).toBe('Error');
    expect(calculator.expression()).toBe('No se puede dividir entre cero');

    calculator.clear();
    expect(calculator.display()).toBe('0');
    expect(calculator.expression()).toBe('');
  });

  it('should support decimals and chained operations', () => {
    calculator.inputDigit('1');
    calculator.inputDecimal();
    calculator.inputDigit('5');
    calculator.selectOperator('+');
    calculator.inputDigit('2');
    calculator.selectOperator('×');
    calculator.inputDigit('2');
    calculator.calculateResult();

    expect(calculator.display()).toBe('7');
  });
});
