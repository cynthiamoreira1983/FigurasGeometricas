import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonImg,
    IonItem,
    IonInput,
    IonButton
} from '@ionic/angular';

import { TrianguloEscaleno } from '../../modelos/triangulo-escaleno';

@Component({
    selector: 'app-triangulo',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        IonCard,
        IonCardHeader,
        IonCardTitle,
        IonCardSubtitle,
        IonCardContent,
        IonImg,
        IonItem,
        IonInput,
        IonButton
    ],
    templateUrl: './triangulo.component.html',
    styleUrls: ['./triangulo.component.scss']
})
export class TrianguloComponent {

    ladoA: number = 0;
    ladoB: number = 0;
    ladoC: number = 0;
    perimetro: number | null = null;

    calcular(): void {

    const a = this.ladoA;
    const b = this.ladoB;
    const c = this.ladoC;

    this.perimetro = null;

    if (![a, b, c].every(Number.isFinite) ||
        a <= 0 || b <= 0 || c <= 0) {
        alert('Ingrese medidas mayores que cero.');
        return;
    }

    if (a + b <= c || a + c <= b || b + c <= a) {
        alert('Las medidas no forman un triangulo valido.');
        return;
    }

    if (a === b || a === c || b === c) {
        alert('Los tres lados deben ser diferentes.');
        return;
    }

    const triangulo = new TrianguloEscaleno(a, b, c);

    this.perimetro = triangulo.calcularPerimetro();
}

}