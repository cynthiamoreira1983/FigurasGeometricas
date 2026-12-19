import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonSelect,
    IonSelectOption
} from '@ionic/angular';

import { CirculoComponent } from '../componentes/circulo/circulo.component';
import { TrianguloComponent } from '../componentes/triangulo/triangulo.component';

@Component({
    selector: 'app-home',
    standalone: true,
    templateUrl: './home.page.html',
    styleUrls: ['./home.page.scss'],
    imports: [
        CommonModule,
        FormsModule,
        IonHeader,
        IonToolbar,
        IonTitle,
        IonContent,
        IonItem,
        IonSelect,
        IonSelectOption,
        CirculoComponent,
        TrianguloComponent
    ]
})
export class HomePage {

    figuraSeleccionada: string = '';

}