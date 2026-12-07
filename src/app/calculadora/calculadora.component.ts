import { Component, inject } from '@angular/core';
import { CalculadoraService } from '../calculadora.service';

type CalculatorButton =
  | {
      label: string;
      type: 'clear' | 'decimal' | 'equals';
      className?: string;
    }
  | {
      label: string;
      type: 'digit';
      value: string;
      className?: string;
    }
  | {
      label: string;
      type: 'operator';
      value: '+' | '-' | '×' | '÷';
      className?: string;
    };

@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  protected readonly calculator = inject(CalculadoraService);
  protected readonly buttons: CalculatorButton[] = [
    { label: 'AC', type: 'clear', className: 'utility' },
    { label: '÷', type: 'operator', value: '÷', className: 'operator' },
    { label: '×', type: 'operator', value: '×', className: 'operator' },
    { label: '−', type: 'operator', value: '-', className: 'operator' },
    { label: '7', type: 'digit', value: '7' },
    { label: '8', type: 'digit', value: '8' },
    { label: '9', type: 'digit', value: '9' },
    { label: '+', type: 'operator', value: '+', className: 'operator' },
    { label: '4', type: 'digit', value: '4' },
    { label: '5', type: 'digit', value: '5' },
    { label: '6', type: 'digit', value: '6' },
    { label: '=', type: 'equals', className: 'equals' },
    { label: '1', type: 'digit', value: '1' },
    { label: '2', type: 'digit', value: '2' },
    { label: '3', type: 'digit', value: '3' },
    { label: '0', type: 'digit', value: '0', className: 'zero' },
    { label: '.', type: 'decimal' },
  ];

  protected press(button: CalculatorButton): void {
    switch (button.type) {
      case 'clear':
        this.calculator.clear();
        break;
      case 'operator':
        this.calculator.selectOperator(button.value);
        break;
      case 'digit':
        this.calculator.inputDigit(button.value);
        break;
      case 'decimal':
        this.calculator.inputDecimal();
        break;
      case 'equals':
        this.calculator.calculateResult();
        break;
    }
  }
}
