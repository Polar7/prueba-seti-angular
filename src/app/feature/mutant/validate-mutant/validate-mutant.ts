import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatButton} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatError, MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {NgClass, NgIf} from '@angular/common';
import {MatCard, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle} from '@angular/material/card';

@Component({
  selector: 'app-validate-mutant',
  imports: [
    FormsModule,
    MatButton,
    MatIconModule,
    MatFormField,
    MatLabel,
    MatInput,
    NgClass,
    MatCardHeader,
    MatCard,
    MatCardContent,
    MatCardTitle,
    MatError,
    MatCardSubtitle,
    NgIf
  ],
  templateUrl: './validate-mutant.html',
  styleUrl: './validate-mutant.css',
})
export class ValidateMutant {

  /**
   * Input del usuario con el ADN
   */
  public dnaInput: string = '';

  /**
   * Mensaje de resultado para mostrar en pantalla
   */
  public result: string | null = null;

  /**
   * Evento para validar el ADN
   */
  public validateDna(): void {
    let dna: string[] = this.dnaInput
      .split('\n')
      .map(row => row.trim().toUpperCase())
      .filter(row => row.length > 0);

    if (!this.isValidDna(dna)) {
      this.result = '❌ ADN inválido';
      return;
    }

    this.result = this.isMutant(dna) ? '🧬 Es MUTANTE' : '👤 Es HUMANO';
  }

  /**
   * Revisa si el ADN introduccido solo maneja las letras A, T, C, G y si todas las filas tienen los mismos caracteres
   * @param dna Array de string del ADN
   * @return True si cumple las condiciones, False de lo contrario
   */
  private isValidDna(dna: Array<string>): boolean {
    const n: number = dna.length;

    if (n === 0) return false;

    const regex: RegExp = /^[ATCG]+$/;

    return dna.every(row =>
      row.length === n && regex.test(row)
    );
  }

  /**
   * Valida si el ADN (cadena de string) recibido es de un mutante
   * Se revisa si hay mas de una secuencia de cuatro letras iguales de forma oblicua, horizontal o vertical
   * @param dna Cadena de string con el ADN
   * @return True si es de un 'Mutante', False de lo contrario
   */
  private isMutant(dna: string[]): boolean {
    const n: number = dna.length;
    let count: number = 0;
    const matrix: string[][] = dna.map(row => row.split(''));

    const directions = [
      { x: 0, y: 1 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 1, y: -1 }
    ];

    const isValid = (x: number, y: number) => x >= 0 && x < n && y >= 0 && y < n;

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        for (const dir of directions) {
          let match: number = 1;
          let x: number = i;
          let y: number = j;

          for (let k = 1; k < 4; k++) {
            x += dir.x;
            y += dir.y;

            if (!isValid(x, y) || matrix[x][y] !== matrix[i][j]) break;
            match++;
          }

          if (match === 4 && ++count > 1) return true;
        }
      }
    }
    return false;
  }

}
