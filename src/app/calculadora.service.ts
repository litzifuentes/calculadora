import { Injectable, signal } from '@angular/core';

type Operator = '+' | '-' | '×' | '÷';

@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  readonly display = signal('0');
  readonly expression = signal('');

  private accumulator: number | null = null;
  private pendingOperator: Operator | null = null;
  private replaceDisplay = false;

  inputDigit(digit: string): void {
    if (this.display() === 'Error') {
      this.clear();
    }

    if (this.replaceDisplay) {
      this.display.set(digit);
      this.replaceDisplay = false;
      return;
    }

    this.display.update((value) => (value === '0' ? digit : value + digit));
  }

  inputDecimal(): void {
    if (this.display() === 'Error') {
      this.clear();
    }

    if (this.replaceDisplay) {
      this.display.set('0.');
      this.replaceDisplay = false;
    } else if (!this.display().includes('.')) {
      this.display.update((value) => value + '.');
    }
  }

  selectOperator(operator: Operator): void {
    if (this.display() === 'Error') {
      return;
    }

    const currentValue = Number(this.display());

    if (this.accumulator !== null && this.pendingOperator && !this.replaceDisplay) {
      const result = this.calculate(this.accumulator, currentValue, this.pendingOperator);
      if (result === null) {
        if (this.pendingOperator === '÷' && currentValue === 0) {
          this.showDivisionError();
        } else {
          this.showCalculationError();
        }
        return;
      }
      this.accumulator = result;
      this.display.set(this.format(result));
    } else if (this.accumulator === null) {
      this.accumulator = currentValue;
    }

    this.pendingOperator = operator;
    this.expression.set(`${this.format(this.accumulator)} ${operator}`);
    this.replaceDisplay = true;
  }

  calculateResult(): void {
    if (this.accumulator === null || this.pendingOperator === null || this.display() === 'Error') {
      return;
    }

    const rightValue = Number(this.display());
    const operator = this.pendingOperator;
    const result = this.calculate(this.accumulator, rightValue, operator);

    if (result === null) {
      if (operator === '÷' && rightValue === 0) {
        this.showDivisionError();
      } else {
        this.showCalculationError();
      }
      return;
    }

    this.expression.set(
      `${this.format(this.accumulator)} ${operator} ${this.format(rightValue)} =`,
    );
    this.display.set(this.format(result));
    this.accumulator = null;
    this.pendingOperator = null;
    this.replaceDisplay = true;
  }

  clear(): void {
    this.display.set('0');
    this.expression.set('');
    this.accumulator = null;
    this.pendingOperator = null;
    this.replaceDisplay = false;
  }

  private calculate(left: number, right: number, operator: Operator): number | null {
    let result: number;
    switch (operator) {
      case '+':
        result = left + right;
        break;
      case '-':
        result = left - right;
        break;
      case '×':
        result = left * right;
        break;
      case '÷':
        if (right === 0) {
          return null;
        }
        result = left / right;
        break;
    }

    return Number.isFinite(result) ? result : null;
  }

  private format(value: number): string {
    return String(Number(value.toPrecision(12)));
  }

  private showDivisionError(): void {
    this.showError('No se puede dividir entre cero');
  }

  private showCalculationError(): void {
    this.showError('El resultado está fuera de rango');
  }

  private showError(message: string): void {
    this.display.set('Error');
    this.expression.set(message);
    this.accumulator = null;
    this.pendingOperator = null;
    this.replaceDisplay = true;
  }
}
